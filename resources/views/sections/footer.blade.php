{{-- ── Footer (React + shadcn/ui Island) ── --}}
@php
    $footerProps = [
        'year' => (string) date('Y'),
        'name' => config('portfolio.name'),
        'whatsappUrl' => config('portfolio.whatsapp_url'),
        'linktreeUrl' => config('portfolio.linktree_url'),
        'github' => config('portfolio.github'),
        'instagram' => config('portfolio.instagram'),
        'youtube' => config('portfolio.youtube'),
        'email' => config('portfolio.email'),
    ];
@endphp

<script id="portfolio-footer-props" type="application/json">{!! json_encode($footerProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="footer-root"></div>

<noscript>
    <footer class="relative z-10 border-t border-border bg-background py-8 px-6">
        <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="text-center sm:text-left">
                <p class="text-sm text-muted-foreground">
                    © {{ date('Y') }} <span class="font-semibold text-foreground">{{ config('portfolio.name') }}</span>.
                    All Rights Reserved.
                </p>
                <p class="text-xs text-muted-foreground mt-0.5">
                    Built with ♥ using Laravel + Tailwind CSS + Alpine.js
                </p>
            </div>
        </div>
    </footer>
</noscript>
