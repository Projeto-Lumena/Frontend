<script setup>
defineProps({
    pedido: Object,
    getImagemProduto: Function,
    formatPrice: Function,
    totalPedido: Function,
    pedidoCancelado: Boolean
})
defineEmits(['combinarEntrega', 'efetuarPagamento'])
</script>
<template>
    <section>
        <div class="mb-9 flex items-center gap-8 border-b border-[#0C2645] pb-5">
            <h1 class="text-center font-[Cinzel] text-3xl text-[#0C2645] md:text-4xl">PEDIDO</h1>
            <span class="text-2xl text-[#2C2828]">N° {{ String(pedido.id).padStart(8, '0') }}</span>
        </div>
        <div v-for="item in pedido.itens" :key="`${item.produto.id}-${item.variacao.id}`" class="mb-3 flex min-h-[185px] border border-[#BFC0C0] p-3">
            <div class="h-[160px] w-[160px] shrink-0 overflow-hidden border border-[#E1E1E1]">
                <img :src="getImagemProduto(item.produto.id)" :alt="item.produto.nome" class="...">
            </div>
            <div class="ml-4 flex flex-1 flex-col justify-between py-1">
                <div>
                    <p class="text-base text-[#2C2828]">Vela Aromática -</p>
                    <p class="text-base text-[#2C2828]">{{ item.produto.nome }}</p>
                    <p class="mt-1 text-sm text-[#2C2828]">Tamanho: {{ item.variacao.tamanho }}</p>
                    <p class="text-sm text-[#2C2828]">Quantidade: {{ item.quantidade }}</p>
                </div>
                <p class="text-xl text-[#2C2828]">Total: R${{ formatPrice(item.total) }}</p>
            </div>
            <div class="hidden w-[70px] shrink-0 text-center text-sm text-[#2C2828] md:block">Status</div>
        </div>
        <div class="mt-12 border-t border-[#BFC0C0]">
            <div class="flex justify-between border-b border-[#BFC0C0] px-5 py-2 text-base text-[#2C2828]">
                <span>Subtotal:</span>
                <span>R${{ formatPrice(pedido.subtotal) }}</span>
            </div>
            <div class="flex justify-between border-b border-[#BFC0C0] px-5 py-2 text-base text-[#2C2828]">
                <span>Frete:</span>
                <span>R${{ formatPrice(pedido.frete) }}</span>
            </div>
            <div class="flex justify-between px-5 py-2 text-2xl text-[#0C2645]">
                <span>Total</span>
                <span>R${{ formatPrice(totalPedido()) }}</span>
            </div>
        </div>
        <div v-if="!pedidoCancelado" class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button type="button" @click="$emit('combinarEntrega')" class="h-[48px] border border-[#0C2645] px-6 text-[#0C2645] transition hover:bg-gray-100">Combinar entrega</button>
            <button type="button" @click="$emit('efetuarPagamento')" class="h-[48px] bg-[#0C2645] px-6 text-white transition hover:bg-[#163657]">Efetuar pagamento</button>
        </div>
    </section>
</template>
