
<script setup>
defineProps({
    remove: Boolean,
    removeMessage: Boolean,
    processing: Boolean
})
defineEmits(['cancelar-remocao', 'confirmar-remocao'])
</script>
<template>
    <Transition name="fade">
        <div v-if="remove" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-5">
            <div class="w-full max-w-[400px] bg-white p-6 text-center shadow-xl">
                <h2 class="text-xl text-[#0C2645] font-[Cinzel] mb-4"> Remover item </h2>
                <p class="text-[#2C2828] text-sm mb-6"> Você deseja remover esse item da sacola?</p>
                <div class="flex gap-3">
                    <button type="button" @click="$emit('cancelar-remocao')" :disabled="processing" class="flex-1 border border-[#0C2645] py-2 text-[#0C2645] hover:bg-gray-100 transition">
                        Cancelar
                    </button>
                    <button type="button" @click="$emit('confirmar-remocao')" :disabled="processing" class="flex-1 bg-[#0C2645] py-2 text-white hover:bg-[#163657] transition disabled:opacity-60">
                        {{ processing ? 'Removendo...' : 'Remover' }}
                    </button>
                </div>
            </div>
        </div>
    </Transition>
    <Transition name="fade">
        <div v-if="removeMessage" class="top-5 md:bottom-auto md:top-30 left-1/2 -translate-x-1/2 fixed z-[110] flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-green-700 shadow-lg">
            <span class="text-lg">✓</span>
            <span> Item removido da sacola! </span>
        </div>
    </Transition>
</template>
<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
