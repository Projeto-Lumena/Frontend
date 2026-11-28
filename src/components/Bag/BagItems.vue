
<script setup>
defineProps({
    items: Array,
    processing: Boolean,
    formatPrice: Function,
    removerItem: Function,
    aumentarQuantidade: Function
})
</script>
<template>
    <div class="lg:grid lg:grid-cols-2 lg:gap-x-5 lg:gap-y-5">
        <div v-for="item in items" :key="item.id" class="flex border border-[#BFC0C0] mb-3 p-2 h-[140px] items-center lg:mb-0 lg:h-[155px]">
            <RouterLink :to="{ name: 'produto', params: { id: item.produtoId || item.id } }" class="w-[118px] h-[120px] shrink-0 lg:w-[132px] lg:h-[135px]">
                <img :src="item.imagem" :alt="`Vela Aromática - ${item.nome}`" class="w-full h-full object-cover" />
            </RouterLink>
            <div class="flex flex-col justify-between h-full ml-3 flex-1 py-1">
                <RouterLink v-if="item.produtoId" :to="{ name: 'produto', params: { id: item.produtoId } }">
                    <p class="text-[14px] leading-[17px] text-[#2C2828]">
                        Vela Aromática -
                    </p>
                    <p class="text-[14px] leading-[17px] text-[#2C2828]">
                        {{ item.nome }}
                    </p>
                    <p class="text-[13px] text-[#2C2828]">
                        Tamanho: {{ item.tamanho }}
                    </p>
                </RouterLink>
                <p class="text-[21px] text-[#2C2828]">
                    R${{ formatPrice(item.preco) }}
                </p>
            </div>
            <div class="flex items-center justify-between border border-[#BFC0C0] w-[81px] h-[38px] mt-20 px-2 lg:mt-[95px]">
                <button type="button" class="text-xl font-light" @click="removerItem(item)" :disabled="processing">
                    −
                </button>
                <span class="text-sm">
                    {{ item.quantidade }}
                </span>
                <button type="button" class="text-xl font-light" @click="aumentarQuantidade(item.id)" :disabled="processing">
                    +
                </button>
            </div>
        </div>
    </div>
</template>
