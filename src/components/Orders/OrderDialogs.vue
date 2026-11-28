
<script setup>
defineProps({
    mostrarConfirmacao: Boolean,
    mostrarSucesso: Boolean
})
defineEmits(['fecharConfirmacao', 'cancelarPedido'])
</script>
<template>
    <div v-if="mostrarConfirmacao" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-5">
        <div class="w-full max-w-[450px] border border-[#BFC0C0] bg-white p-8 text-center shadow-lg">
            <h2 class="font-[Cinzel] text-2xl text-[#0C2645]">Cancelar pedido?</h2>
            <p class="mt-5 text-base leading-6 text-[#2C2828]">Tem certeza de que deseja cancelar este pedido? Essa ação não poderá ser desfeita.</p>
            <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button type="button" @click="$emit('fecharConfirmacao')" class="h-[48px] border border-[#0C2645] px-5 text-[#0C2645] transition hover:bg-gray-100">Não, voltar</button>
                <button type="button" @click="$emit('cancelarPedido')" class="h-[48px] bg-[#0C2645] px-5 text-white transition hover:bg-[#163657]">Sim, cancelar pedido</button>
            </div>
        </div>
    </div>
    <div v-if="mostrarSucesso" class="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 px-5">
        <div class="w-full max-w-[400px] border border-[#BFC0C0] bg-white p-8 text-center shadow-lg">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0C2645] text-2xl text-[#0C2645]">✓</div>
            <h2 class="mt-5 font-[Cinzel] text-2xl text-[#0C2645]">Pedido cancelado</h2>
            <p class="mt-3 text-[#2C2828]">O pedido foi cancelado com sucesso.</p>
        </div>
    </div>
</template>
