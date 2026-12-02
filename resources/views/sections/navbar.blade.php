{{-- ── Floating Glass Navbar (React + shadcn/ui + Motion Island) ── --}}
<div id="navbar-root"></div>
<noscript>
    <header class="sticky top-2 sm:top-3 z-50 px-3 sm:px-6 w-full max-w-6xl mx-auto">
        <nav id="navbar" class="glass-pill rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between">
            <a href="#home" class="group flex items-center gap-2.5 text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 no-underline">
                <span class="size-8 rounded-xl bg-gradient-to-br from-primary-600 via-primary-500 to-cyan-400 flex items-center justify-center text-white text-xs font-black">A</span>
                <div class="flex items-center gap-1 font-extrabold">
                    <span class="text-gradient">Alfath</span>
                    <span class="text-slate-800 dark:text-slate-200">NH</span>
                </div>
            </a>
            <ul class="hidden md:flex items-center gap-1 lg:gap-2 list-none m-0 p-0">
                @foreach (['home' => 'Home', 'about' => 'About', 'skills' => 'Skills', 'projects' => 'Projects', 'timeline' => 'Journey', 'contact' => 'Contact'] as $anchor => $label)
                    <li><a href="#{{ $anchor }}" class="px-3 py-1.5 rounded-lg text-sm font-medium no-underline">{{ $label }}</a></li>
                @endforeach
            </ul>
            <a href="#contact" class="btn-primary !min-h-[38px] !py-1.5 !px-4 !text-xs !rounded-lg no-underline">Get In Touch</a>
        </nav>
    </header>
</noscript>
