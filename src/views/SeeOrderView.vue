<script setup>
import { onMounted, ref } from 'vue'
import { useOrderData } from '@/composables/useOrderData'
import { useOrderActions } from '@/composables/useOrderActions'
import OrderItems from '@/components/Orders/OrderItems.vue'
import OrderStatus from '@/components/Orders/OrderStatus.vue'
import OrderDialogs from '@/components/Orders/OrderDialogs.vue'
const { pedido, loading, error, statuspassos, pedidoCancelado, isCompleted, getImagemProduto, formatPrice, totalPedido, carregarPedido } = useOrderData()
const mostrarConfirmacao = ref(false)
const mostrarSucesso = ref(false)
const { combinarEntrega, efetuarPagamento, abrirConfirmacao, fecharConfirmacao, cancelarPedido, comprarNovamente, voltarInicio } = useOrderActions({ pedido, pedidoCancelado, mostrarConfirmacao, mostrarSucesso, formatPrice, totalPedido })
onMounted(carregarPedido)
</script>
<template>
    <main v-if="loading" class="min-h-screen bg-white px-5 pb-20 pt-28 md:px-10 md:pt-[175px]">
        <div class="flex min-h-[500px] items-center justify-center text-[#0C2645]">Carregando pedido...</div>
    </main>
    <main v-else-if="error" class="min-h-screen bg-white px-5 pb-20 pt-28 md:px-10 md:pt-[175px]">
        <div class="mx-auto max-w-[700px] py-20 text-center">
            <p class="mb-6 text-[#2C2828]">{{ error }}</p>
            <button type="button" @click="carregarPedido" class="border border-[#0C2645] px-8 py-3 text-[#0C2645]">Tentar novamente</button>
        </div>
    </main>
    <main v-else-if="pedido" class="min-h-screen bg-white px-5 pb-20 pt-28 md:px-10 md:pt-[175px]">
        <section class="mx-auto max-w-[1250px]">
            <div class="grid grid-cols-1 gap-16 lg:grid-cols-[450px_1fr] lg:gap-[130px]">
                <OrderItems :pedido="pedido" :getImagemProduto="getImagemProduto" :formatPrice="formatPrice" :totalPedido="totalPedido" :pedidoCancelado="pedidoCancelado" @combinarEntrega="combinarEntrega" @efetuarPagamento="efetuarPagamento" />
                <OrderStatus :statuspassos="statuspassos" :isCompleted="isCompleted" :pedido="pedido" :pedidoCancelado="pedidoCancelado" @abrirConfirmacao="abrirConfirmacao" @comprarNovamente="comprarNovamente" @voltarInicio="voltarInicio" />
            </div>
        </section>
    </main>
    <OrderDialogs :mostrarConfirmacao="mostrarConfirmacao" :mostrarSucesso="mostrarSucesso" @fecharConfirmacao="fecharConfirmacao" @cancelarPedido="cancelarPedido" />
</template>
