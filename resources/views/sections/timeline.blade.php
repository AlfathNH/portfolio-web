{{-- ── Timeline Section (React + shadcn/ui + Motion Island) ── --}}
@php
    $serializedTimeline = $timeline->map(fn ($entry) => [
        'id' => (int) $entry->id,
        'type' => $entry->type,
        'title' => $entry->title,
        'institution' => $entry->institution,
        'description' => $entry->description,
        'image_url' => $entry->image_url ? asset($entry->image_url) : null,
        'period' => $entry->period,
        'is_current' => (bool) $entry->is_current,
    ])->values()->all();

    $timelineProps = [
        'awards' => config('portfolio.awards', []),
        'timeline' => $serializedTimeline,
    ];
@endphp

<script id="portfolio-timeline-props" type="application/json">{!! json_encode($timelineProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="timeline-root"></div>

<noscript>
    <section id="timeline" class="relative z-10">
        <div class="section-inner">
            <h2 class="section-title">Career &amp; Education Roadmap</h2>
            @foreach($timeline as $entry)
                <div>
                    <h3>{{ $entry->title }}</h3>
                    <p>{{ $entry->institution }}</p>
                </div>
            @endforeach
        </div>
    </section>
</noscript>
