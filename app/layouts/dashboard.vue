<template>
    <div class="bg-red-500 flex flex-col gap-2">Dashboard Header
        <NuxtLink to="/">
            Home
        </NuxtLink>

        <NuxtLink to="/dashboard">
            Dashboard
        </NuxtLink>

        <NuxtLink to="/dashboard/settings">
            Settings
        </NuxtLink>
    </div>
    <main>
        <slot />
    </main>
    <div class="bg-red-500">Dashboard Footer</div>
</template>