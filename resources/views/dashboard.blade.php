<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Student Task Tracker</title>
        @if (app()->isProduction())
            <link rel="stylesheet" href="{{ asset('build/assets/app-DZOBy_ui.css') }}">
        @else
            @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @endif
    </head>
    <body class="bg-slate-100 text-slate-900">
        <div id="app"></div>
        @if (app()->isProduction())
            <script type="module" src="{{ asset('build/assets/app-DshKS020.js') }}"></script>
        @endif
    </body>
</html>
