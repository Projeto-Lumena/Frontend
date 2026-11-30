
<script setup>
defineProps({
    statuspassos: Array,
    isCompleted: Function,
    pedido: Object,
    pedidoCancelado: Boolean
})
defineEmits(['abrirConfirmacao', 'comprarNovamente', 'voltarInicio'])
</script>
<template>
    <section>
        <h2 class="mb-9 border-b border-[#0C2645] pb-5 font-[Cinzel] text-4xl text-[#0C2645]">STATUS DO PEDIDO</h2>
        <div class="relative ml-1">
            <div class="absolute bottom-[45px] left-[32px] top-[45px] w-[2px] bg-[#BFC0C0]"></div>
            <div v-for="(passo, index) in statuspassos" :key="passo.value" class="relative flex min-h-[135px]">
                <div class="relative z-10 flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-full border bg-white" :class="isCompleted(index) ? 'border-[#0C2645]' : 'border-[#BFC0C0]'">
                    <div class="h-[35px] w-[35px]" :class="isCompleted(index) ? 'bg-[#0C2645]' : 'bg-[#BFC0C0]'" :style="{ mask: `url(${passo.icon}) center / contain no-repeat`, '-webkit-mask': `url(${passo.icon}) center / contain no-repeat` }"></div>
                </div>
                <div class="ml-5 flex flex-1 flex-col justify-center">
                    <h3 class="text-xl" :class="isCompleted(index) ? 'text-[#2C2828]' : 'text-[#B0B0B0]'">{{ passo.title }}</h3>
                    <p class="mt-1 text-sm" :class="isCompleted(index) ? 'text-[#2C2828]' : 'text-[#B0B0B0]'">{{ passo.description }}</p>
                </div>
                <span class="shrink-0 pt-1 text-sm" :class="isCompleted(index) ? 'text-[#2C2828]' : 'text-[#B0B0B0]'">{{ isCompleted(index) ? pedido.data : 'DD/MM/AAAA' }}</span>
            </div>
        </div>
        <div v-if="pedidoCancelado" class="mt-2 border border-[#BFC0C0] px-5 py-4 text-center text-[#2C2828]">
            <p class="text-lg">Pedido cancelado</p>
            <p class="mt-1 text-sm">Este pedido não poderá mais ser alterado.</p>
        </div>
        <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button v-if="!pedidoCancelado" type="button" @click="$emit('abrirConfirmacao')" class="h-[48px] border border-[#0C2645] px-6 text-[#0C2645] transition hover:bg-gray-100">Cancelar pedido</button>
            <button type="button" @click="$emit('comprarNovamente')" class="h-[48px] bg-[#0C2645] px-6 text-white transition hover:bg-[#163657]">Comprar novamente</button>
        </div>
        <button type="button" @click="$emit('voltarInicio')" class="mt-5 w-full text-center text-sm text-[#0C2645] underline transition hover:text-[#163657]">Voltar ao início</button>
    </section>
</template>
