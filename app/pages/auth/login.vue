<template>
    <h1>Login Page</h1>
    <div class="flex flex-col">
        <input type="text" placeholder="Username" class="mb-2 p-2 border rounded" />
        <input type="password" placeholder="Password" class="mb-2 p-2 border rounded" />
        <button class="bg-green-400 p-4 hover:bg-green-500 cursor-pointer">Login</button>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    alias: ['/login'],
    layout: 'auth'
})
</script>