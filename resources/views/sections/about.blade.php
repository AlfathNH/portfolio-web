{{-- ── About Section (React + shadcn/ui + Motion Island) ── --}}
@php
    $stats = config('portfolio.stats');
    $aboutProps = [
        'name' => config('portfolio.name'),
        'location' => config('portfolio.location'),
        'phone' => config('portfolio.phone'),
        'whatsappUrl' => config('portfolio.whatsapp_url'),
        'stats' => [
            'projects_built' => (int) ($stats['projects_built'] ?? 4),
            'awards_won' => (int) ($stats['awards_won'] ?? 4),
            'years_study' => (int) ($stats['years_study'] ?? 2),
            'total_skills' => (int) ($stats['total_skills'] ?? 16),
        ],
        'photos' => [
            'almamater' => asset('images/profile-almamater.jpg'),
            'project_day' => asset('images/activity-project-day.jpg'),
            'casual' => asset('images/casual-pose.jpg'),
        ],
    ];
@endphp

<script id="portfolio-about-props" type="application/json">{!! json_encode($aboutProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="about-root"></div>

<noscript>
    <section id="about" class="relative z-10">
        <div class="section-inner">
            <h2 class="section-title">Turning Ideas into Impactful Reality</h2>
            <p>I am a 2nd-year Information Systems student at Politeknik Negeri Subang (POLSUB).</p>
            <p>{{ config('portfolio.location') }} · WA: {{ config('portfolio.phone') }}</p>
        </div>
    </section>
</noscript>
