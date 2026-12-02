{{-- ── AI Chatbot Widget (React + shadcn/ui + Motion Island) ── --}}
@if(config('portfolio.chatbot_enabled'))
@php
    $chatbotProps = [
        'email' => config('portfolio.email'),
        'maxMessages' => (int) config('portfolio.chatbot_max_messages', 10),
        'avatarUrl' => asset('images/chatbot-avatar.png'),
    ];
@endphp
<script id="portfolio-chatbot-props" type="application/json">{!! json_encode($chatbotProps, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>
<div id="chatbot-root"></div>
@endif
