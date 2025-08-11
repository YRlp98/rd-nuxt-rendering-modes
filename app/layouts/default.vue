<template>
    <div class="bg-blue-500 flex justify-center-safe _overflow-scroll items-center gap-2 text-white">Default Header
        <NuxtLink to="/">
            Home
        </NuxtLink>

        <NuxtLink to="/about-us">
            About Us
        </NuxtLink>

        <NuxtLink to="/dashboard">
            Dashboard
        </NuxtLink>
    </div>
    <main>
        <slot />
    </main>
    <div class="bg-blue-500">Default Footer</div>
</template>