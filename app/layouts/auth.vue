<template>
    <div class="bg-amber-500 flex justify-center items-center gap-2 text-white">Auth Header
        <NuxtLink to="/">
            Home
        </NuxtLink>
    </div>
    <main class="bg-black p-5">
        <slot />
    </main>
    <div class="bg-amber-500">Auth Footer</div>
</template>