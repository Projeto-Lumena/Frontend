<script setup>
defineProps({
    addToBagMessage: Boolean
})
</script>
<template>
    <Transition name="fade">
        <div v-if="addToBagMessage" class="fixed top-5 md:bottom-auto md:top-30 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-green-700 shadow-lg">
            <span class="text-lg">✓</span>
            <span>Produto adicionado à sacola!</span>
        </div>
    </Transition>
</template>
<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
<script setup>
defineProps({
    addToBagMessage: Boolean
})
</script>
<template>
    <Transition name="fade">
        <div v-if="addToBagMessage" class="fixed top-5 md:bottom-auto md:top-30 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-green-700 shadow-lg">
            <span class="text-lg">✓</span>
            <span>Produto adicionado à sacola!</span>
        </div>
    </Transition>
</template>
<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>

