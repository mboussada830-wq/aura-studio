import { NextRequest, NextResponse } from 'next/server';
import { notifySchema } from '@/lib/validations';
import { checkRateLimit, getClientIdentifier } from '@/lib/rate-limit';
import { tryConnectToDatabase } from '@/lib/db';
import { Signup } from '@/models/Signup';
import { notifyNewSignup } from '@/services/email';

export async function POST(request: NextRequest) {
  try {
    const identifier = getClientIdentifier(request);
    const { allowed } = checkRateLimit(identifier);

    if (!allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a moment and try again.' },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
    }

    const parsed = notifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.flatten().fieldErrors.email?.[0] || 'Invalid email.' },
        { status: 422 }
      );
    }

    const email = parsed.data.email.toLowerCase().trim();

    // Persist if a database is configured; skip silently otherwise.
    const db = await tryConnectToDatabase();
    if (db) {
      try {
        await Signup.findOneAndUpdate({ email }, { email }, { upsert: true });
      } catch (error) {
        // A duplicate-key race or transient error here shouldn't fail
        // the request — the email notification below is the fallback
        // record of this signup either way.
        console.error('[api/notify] Failed to persist signup:', error);
      }
    }

    // Always attempt the email notification (no-ops if not configured).
    await notifyNewSignup(email);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error('[api/notify] Unexpected error:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
