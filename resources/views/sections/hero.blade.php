{{-- ── Hero Section (React + shadcn/ui + Motion Island) ── --}}
@php
    $availabilityKey = config('portfolio.availability');
    $availabilityLabel = config("portfolio.availability_labels.{$availabilityKey}", 'Open to Work');
    $heroProps = [
        'name' => config('portfolio.name'),
        'availabilityLabel' => $availabilityLabel,
        'roles' => config('portfolio.roles', []),
        'github' => config('portfolio.github'),
        'instagram' => config('portfolio.instagram'),
        'youtube' => config('portfolio.youtube'),
        'email' => config('portfolio.email'),
        'avatarUrl' => asset('images/profile-almamater.jpg'),
    ];
@endphp

<script id="portfolio-hero-props" type="application/json">{!! json_encode($heroProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="hero-root" class="min-h-[90vh]"></div>

<noscript>
    <section id="home" class="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 pt-12 pb-16 lg:py-24 z-10 overflow-hidden">
        <div class="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            <div class="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
                <div class="hero-badge visible">
                    <span class="text-xs font-semibold tracking-wide uppercase">{{ $availabilityLabel }} · Available for Collaboration</span>
                </div>
                <h1 class="text-display text-slate-900 dark:text-white mb-4">
                    Hi, I'm <br class="hidden sm:inline">
                    <span class="text-gradient">Alfath Noorislami</span>
                </h1>
                <div class="text-slate-600 dark:text-slate-300 text-base sm:text-lg lg:text-xl font-medium max-w-xl mb-6 leading-relaxed">
                    Information Systems Student at <span class="font-bold text-slate-900 dark:text-slate-100">Politeknik Negeri Subang</span>
                </div>
                <p class="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                    Fusing high-performance backend architecture, modern web design, and computer vision AI to build practical digital solutions.
                </p>
                <div class="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto mb-8">
                    <a href="#projects" class="btn-primary w-full sm:w-auto text-center" id="hero-view-work">Explore Projects</a>
                    <a href="#contact" class="btn-secondary w-full sm:w-auto text-center" id="hero-contact">Get In Touch</a>
                </div>
            </div>
        </div>
    </section>
</noscript>
