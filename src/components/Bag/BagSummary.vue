
<script setup>
defineProps({
    subtotal: Number,
    descontos: Number,
    total: Number,
    formatPrice: Function
})
</script>
<template>
    <div class="relative z-10 bg-[#0C2645] w-full mt-6 mb-6 lg:sticky lg:top-auto lg:bottom-8 lg:self-end lg:mt-0 lg:mb-0 lg:w-full lg:bg-transparent">
        <div class="border-t border-[#BFC0C0] bg-white">
            <div class="flex justify-between px-4 py-2 text-sm lg:px-5 lg:py-3">
                <span>Subtotal:</span>
                <span>R${{ formatPrice(subtotal) }}</span>
            </div>
            <div class="flex justify-between border-t border-[#BFC0C0] px-4 py-2 text-sm lg:px-5 lg:py-3">
                <span>Descontos</span>
                <span>R${{ formatPrice(descontos) }}</span>
            </div>
        </div>
        <RouterLink to="/fazer-pedido" class="w-full">
            <button type="button" class="w-full h-15 bg-[#0C2645] text-white text-lg flex items-center justify-between px-4 hover:bg-[#163657] transition lg:h-[52px] lg:px-5">
                <span>Finalizar pedido</span>
                <span>R${{ formatPrice(total) }}</span>
            </button>
        </RouterLink>
    </div>
</template>
