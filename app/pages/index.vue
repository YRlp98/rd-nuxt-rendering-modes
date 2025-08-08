<template>
    <div class="bg-slate-100">
        <h1>Home page</h1>

        <UCarousel v-slot="{ item }" :items="items" :ui="{ item: 'basis-1/3' }">
            <img :src="item" width="234" height="234" class="rounded-lg">
        </UCarousel>

        <UButton class="btn" trailing-icon="i-lucide-arrow-right" size="md">Button</UButton>
    </div>
</template>

<script setup lang="ts">
const items = [
    'https://picsum.photos/468/468?random=1',
    'https://picsum.photos/468/468?random=2',
    'https://picsum.photos/468/468?random=3',
    'https://picsum.photos/468/468?random=4',
    'https://picsum.photos/468/468?random=5',
    'https://picsum.photos/468/468?random=6'
]
</script>