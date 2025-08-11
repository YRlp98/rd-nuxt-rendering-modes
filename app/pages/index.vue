<template>
    <div class="bg-slate-100 space-y-8">
        <h1 class="text-green-500 font-extrabold">Home page</h1>

        <UCarousel class="mask-x-from-75%" v-slot="{ item }" :items="items" :ui="{ item: 'basis-1/3' }">
            <img :src="item" width="234" height="234" class="rounded-lg">
        </UCarousel>

        <div class="text-gray-700 text-lg font-semibold w-20 h-80 wrap-anywhere border">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit yousefroshandel1999@gmail.com.
        </div>

        <div class="text-gray-700 text-lg font-semibold w-20 h-80 wrap-break-word border">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit yousefroshande1999@gmail.com.
        </div>

        <UButton class="btn !bg-yousef animate-bounce" trailing-icon="i-lucide-arrow-right" size="md">Button</UButton>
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