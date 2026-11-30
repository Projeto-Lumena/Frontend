<script setup>
import { computed } from 'vue'
import { useBagStore } from '@/stores/bag.js'
import { useBagActions } from '@/composables/useBagActions.js'
import BagNotifications from '@/components/Bag/BagNotifications.vue'
import BagItems from '@/components/Bag/BagItems.vue'
import BagSummary from '@/components/Bag/BagSummary.vue'
const bagStore = useBagStore()
const items = computed(() => bagStore.items)
const { remove, removeMessage, bagError, processing, formatPrice, removerItem, confirmarRemocao, cancelarRemocao, aumentarQuantidade } = useBagActions(bagStore)
</script>
<template>
    <BagNotifications :remove="remove" :remove-message="removeMessage" :processing="processing" @cancelar-remocao="cancelarRemocao" @confirmar-remocao="confirmarRemocao" />
    <h1 class="text-4xl text-center text-[#0C2645] font-[Cinzel] md:text-4xl lg:text-5xl mt-10 mb-10 lg:text-left lg:max-w-[1250px] lg:mt-40 lg:mx-auto">
        Sacola
    </h1>
    <p v-if="bagError" class="text-center text-red-600 mb-4">
        {{ bagError }}
    </p>
    <section class="mx-auto w-[calc(100%-54px)] max-w-[900px] pb-4 mb-4 lg:pb-0 lg:mb-20 lg:max-w-[1250px]">
        <p v-if="bagStore.loading" class="text-center text-[#2C2828] py-10">
            Carregando sua sacola...
        </p>
        <div v-else-if="items.length === 0" class="border border-gray-300 bg-white p-8 lg:p-19 text-center">
            <p class="text-[#0C2645] font-serif">
                Sua sacola está vazia.
            </p>
            <p class="text-sm text-gray-500 mt-2">
                Confira nossos produtos e encontre sua próxima vela aromática favorita.
            </p>
            <RouterLink to="/" class="inline-block mt-6 bg-[#0C2645] text-white px-6 py-3 hover:bg-[#163657] transition">
                Conferir produtos
            </RouterLink>
        </div>
        <div v-else class="lg:grid lg:grid-cols-[1fr_375px] lg:gap-12 lg:items-start">
            <BagItems :items="items" :processing="processing" :format-price="formatPrice" :remover-item="removerItem" :aumentar-quantidade="aumentarQuantidade" />
            <BagSummary :subtotal="bagStore.subtotal" :descontos="bagStore.descontos" :total="bagStore.total" :format-price="formatPrice" />
        </div>
    </section>
</template>
