
<script setup>
import { useAddToBag } from '@/composables/useAddToBag.js'
import AddToBagMessage from '@/components/products/AddToBagMessage.vue'
import SizeSelector from '@/components/products/SizeSelector.vue'
const props = defineProps({
    product: Object
})
const { mostrarTamanhos, tamanhoSelecionado, addToBagMessage, addToBagError, addingToBag, variacoes, abrirTamanhos, fecharTamanhos, adicionarASacola } = useAddToBag(() => props.product)
function selecionarTamanho(variacao) {
    tamanhoSelecionado.value = variacao
}
</script>
<template>
    <AddToBagMessage :add-to-bag-message="addToBagMessage" />
    <div class="m-2 border text-center border-[#E7EAE9] p-1 hover:shadow-xl">
        <RouterLink :to="{ name: 'produto', params: { id: product.id } }">
            <img :src="product.imagem?.url" :alt="product.nome" class="w-full object-cover mb-2" />
            <h2 class="mb-4">
                Vela Aromática {{ product.nome }}
            </h2>
        </RouterLink>
        <div class="flex items-center justify-between px-4 pb-2">
            <p class="text-[#2C2828] text-sm font-semibold">
                R$ {{ product.precoMin.toFixed(2).replace('.', ',') }} - R$ {{ product.precoMax.toFixed(2).replace('.', ',') }}
            </p>
            <button type="button" @click="abrirTamanhos" class="flex items-center justify-center">
                <img src="/icons/sacolaAzul.png" alt="Sacola" class="w-6 h-6 cursor-pointer">
            </button>
        </div>
        <SizeSelector :mostrar-tamanhos="mostrarTamanhos" :variacoes="variacoes" :tamanho-selecionado="tamanhoSelecionado" :adding-to-bag="addingToBag" :add-to-bag-error="addToBagError" @fechar="fecharTamanhos" @selecionar-tamanho="selecionarTamanho" @adicionar="adicionarASacola" />
    </div>
</template>
