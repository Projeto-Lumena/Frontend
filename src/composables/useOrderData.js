import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import comprasApi from '@/api/comprasApi'
export function useOrderData() {
    const route = useRoute()
    const productsStore = useProductsStore()
    const pedido = ref(null)
    const loading = ref(true)
    const error = ref('')
    const statuspassos = [
        { value: 'Pedido Realizado', title: 'Pedido Realizado', description: 'Pedido realizado, aguardando pagamento.', icon: '/icons/pedido.svg' },
        { value: 'Pago', title: 'Pagamento Realizado', description: 'Pedido pago, aguardando entrega.', icon: '/icons/pagamento.svg' },
        { value: 'Entregue', title: 'Entregue', description: 'Pedido entregue.', icon: '/icons/entregue.svg' }
    ]
    const currentStatusIndex = computed(() => {
        if (!pedido.value?.status) return -1
        return statuspassos.findIndex(passo => passo.value === pedido.value.status)
    })
    const pedidoCancelado = computed(() => pedido.value?.status === 'Cancelado')
    function isCompleted(index) {
        return currentStatusIndex.value >= index
    }
    function getImagemProduto(produtoId) {
        const produto = productsStore.products.find(p => String(p.id) === String(produtoId))
        return produto?.imagem?.url || ''
    }
    function formatPrice(value) {
        const numero = Number(value)
        if (isNaN(numero)) return '0,00'
        return numero.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }
    function totalPedido() {
        return Number(pedido.value?.subtotal || 0) + Number(pedido.value?.frete || 0)
    }
    async function carregarPedido() {
        if (productsStore.products.length === 0) {
            await productsStore.fetchProducts()
        }
        try {
            error.value = ''
            loading.value = true
            const id = route.params.id
            if (!id) {
                throw new Error('ID do pedido não informado.')
            }
            // Busca o pedido diretamente no backend
            const pedidoApi = await comprasApi.getById(id)
            if (!pedidoApi) {
                throw new Error('Pedido não encontrado.')
            }
            // Recupera os dados adicionais que ainda estão no localStorage
            let dadosLocais = {}
            const pedidoSalvo = localStorage.getItem(`lumena-pedido-${id}`)
            if (pedidoSalvo) {
                try {
                    dadosLocais = JSON.parse(pedidoSalvo)
                } catch (err) {
                    console.error('Erro ao ler dados locais do pedido:', err)
                }
            }
            const subtotal = (pedidoApi.itens || []).reduce((total, item) => total + Number(item.total || 0), 0)
            const statusBackend = pedidoApi.status === 'Finalizado' ? 'Pedido Realizado' : pedidoApi.status
            pedido.value = {
                ...pedidoApi,
                status: statusBackend || dadosLocais.status || '',
                data: dadosLocais.data || '',
                subtotal: dadosLocais.subtotal ?? subtotal,
                frete: dadosLocais.frete ?? 0,
                metodoPagamento: dadosLocais.metodoPagamento || '',
                tipoEntrega: dadosLocais.tipoEntrega || '',
                endereco: dadosLocais.endereco || '',
                distancia: dadosLocais.distancia ?? null
            }
        } catch (err) {
            console.error('Erro ao carregar pedido:', err)
            error.value = 'Não foi possível carregar o pedido. Verifique se ele existe e tente novamente.'
        } finally {
            loading.value = false
        }
    }
    return { pedido, loading, error, statuspassos, currentStatusIndex, pedidoCancelado, isCompleted, getImagemProduto, formatPrice, totalPedido, carregarPedido }
}
