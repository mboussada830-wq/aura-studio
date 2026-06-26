import { BackgroundVideo } from '@/components/background-video';
import { NotifyForm } from '@/components/notify-form';

export default function ComingSoonPage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <BackgroundVideo />

      {/* Dark scrim so text stays legible over any footage */}
      <div className="fixed inset-0 z-[1] bg-gradient-to-b from-ink/0 via-ink/0 to-ink/80" />

      <div className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 md:px-12 md:py-10">
        {/* Top: logo */}
        <div className="">
          <span className="">
            <span className="" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-paper"></span>
        </div>

        {/* Bottom: tagline + signup */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-eyebrow uppercase tracking-[0.18em] text-paper/100">
              Coming soon
            </p>
            <h1 className="max-w-2xl text-display font-medium text-paper">
              Something unforgettable is on the way.
            </h1>
          </div>

          <NotifyForm />
        </div>
      </div>
    </main>
  );
}
