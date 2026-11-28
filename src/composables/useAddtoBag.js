import { ref, computed, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBagStore } from '@/stores/bag.js'
import { useAuthStore } from '@/stores/auth'
export function useAddToBag(getProduct) {
    const router = useRouter()
    const route = useRoute()
    const bagStore = useBagStore()
    const authStore = useAuthStore()
    const mostrarTamanhos = ref(false)
    const tamanhoSelecionado = ref(null)
    const addToBagMessage = ref(false)
    const addToBagError = ref('')
    const addingToBag = ref(false)
    let timeoutMensagem = null
    const variacoes = computed(() => {
        const product = getProduct()
        if (!product?.variacoes) return []
        return product.variacoes.map(v => ({
            id: v.id,
            tamanho: String(v.tamanho ?? '').trim().toUpperCase(),
            preco: Number(v.preco)
        }))
    })
    function abrirTamanhos(event) {
        event.preventDefault()
        event.stopPropagation()
        addToBagError.value = ''
        mostrarTamanhos.value = true
        if (variacoes.value.length) {
            tamanhoSelecionado.value = variacoes.value[0]
        }
    }
    function fecharTamanhos() {
        mostrarTamanhos.value = false
    }
    async function adicionarASacola() {
        const product = getProduct()
        if (!tamanhoSelecionado.value || addingToBag.value) return
        addToBagError.value = ''
        addToBagMessage.value = false
        if (!authStore.isAuthenticated) {
            await router.push({
                name: 'login',
                query: { redirect: route.fullPath }
            })
            return
        }
        addingToBag.value = true
        try {
            await bagStore.addToBag({
                id: tamanhoSelecionado.value.id,
                produtoId: product.id,
                nome: product.nome,
                tamanho: tamanhoSelecionado.value.tamanho,
                preco: tamanhoSelecionado.value.preco,
                imagem: product.imagem?.url
            })
            fecharTamanhos()
            addToBagMessage.value = true
            if (timeoutMensagem) {
                clearTimeout(timeoutMensagem)
            }
            timeoutMensagem = setTimeout(() => {
                addToBagMessage.value = false
            }, 4000)
        } catch (error) {
            console.error('Erro ao adicionar produto à sacola:', error)
            addToBagError.value =
                error.response?.data?.detail ||
                error.response?.data?.itens?.[0] ||
                error.message ||
                'Não foi possível adicionar o produto à sacola.'
        } finally {
            addingToBag.value = false
        }
    }
    onUnmounted(() => {
        if (timeoutMensagem) {
            clearTimeout(timeoutMensagem)
        }
    })
    return { mostrarTamanhos, tamanhoSelecionado, addToBagMessage, addToBagError, addingToBag, variacoes, abrirTamanhos, fecharTamanhos, adicionarASacola }
}
