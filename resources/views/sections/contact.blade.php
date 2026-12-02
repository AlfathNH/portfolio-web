{{-- ── Contact Section (React + shadcn/ui + Motion Island) ── --}}
@php
    $contactProps = [
        'whatsappUrl' => config('portfolio.whatsapp_url'),
        'linktree' => config('portfolio.linktree'),
        'linktreeUrl' => config('portfolio.linktree_url'),
        'github' => config('portfolio.github'),
        'instagram' => config('portfolio.instagram'),
        'youtube' => config('portfolio.youtube'),
        'email' => config('portfolio.email'),
    ];
@endphp

<script id="portfolio-contact-props" type="application/json">{!! json_encode($contactProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="contact-root"></div>

<noscript>
    <section id="contact" class="relative z-10">
        <div class="section-inner">
            <h2 class="section-title">Let's work together</h2>
            <p>Email: {{ config('portfolio.email') }}</p>
        </div>
    </section>
</noscript>
