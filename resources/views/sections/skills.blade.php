{{-- ── Skills & Technologies (React + shadcn/ui + Motion Island) ── --}}
@php
    $serializedSkills = [];
    foreach ($skills as $catKey => $catData) {
        $serializedSkills[$catKey] = [
            'label' => $catData['label'],
            'items' => $catData['items']->map(fn ($s) => [
                'name' => $s->name,
                'category' => $s->category,
                'level' => $s->level,
                'level_label' => $s->level_label,
                'level_percent' => (int) $s->level_percent,
                'icon_class' => $s->icon_class,
                'icon_url' => $s->icon_url,
                'color' => $s->color,
            ])->values()->all(),
        ];
    }
    $skillsProps = ['skills' => $serializedSkills];
@endphp

<script id="portfolio-skills-props" type="application/json">{!! json_encode($skillsProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="skills-root"></div>

<noscript>
    <section id="skills" class="relative z-10">
        <div class="section-inner">
            <h2 class="section-title">Skills &amp; Technologies</h2>
            <p>Tools and languages I utilize across modern web development, backend engineering, data modeling, and user experience design.</p>
        </div>
    </section>
</noscript>
