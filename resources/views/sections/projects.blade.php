{{-- ── Featured Projects (React + shadcn/ui + Motion Island) ── --}}
@php
    $serializedProjects = $projects->map(fn ($p) => [
        'slug' => $p->slug,
        'title' => $p->title,
        'description' => $p->description,
        'category' => $p->category,
        'tech_stack' => $p->tech_stack ?? [],
        'highlights' => $p->highlights ?? [],
        'github_url' => $p->github_url,
        'image_url' => $p->image_url ? asset($p->image_url) : null,
        'status' => $p->status,
    ])->values()->all();

    $projectsProps = [
        'projects' => $serializedProjects,
        'github' => config('portfolio.github'),
        'assets' => [
            'memecamTelemetry' => asset('images/meme-cam-mockup.png'),
            'vertexFigma' => asset('images/projects/project-vertex-figma.png'),
        ],
    ];
@endphp

<script id="portfolio-projects-props" type="application/json">{!! json_encode($projectsProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="projects-root"></div>

<noscript>
    <section id="projects" class="relative z-10">
        <div class="section-inner">
            <h2 class="section-title">Featured Projects</h2>
            @foreach($projects as $project)
                <div>
                    <h3>{{ $project->title }}</h3>
                    <p>{{ $project->description }}</p>
                </div>
            @endforeach
        </div>
    </section>
</noscript>
