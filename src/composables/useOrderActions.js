import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBagStore } from '@/stores/bag'
export function useOrderActions({ pedido, pedidoCancelado, mostrarConfirmacao, mostrarSucesso, formatPrice, totalPedido }) {
    const router = useRouter()
    const authStore = useAuthStore()
    const bagStore = useBagStore()
    const WHATSAPP_VENDEDORA = '554796973888'
    function abrirWhatsApp(mensagem) {
        window.open(`https://wa.me/${WHATSAPP_VENDEDORA}?text=${encodeURIComponent(mensagem)}`, '_blank')
    }
    function combinarEntrega() {
        if (!pedido.value || pedidoCancelado.value) return
        const mensagem = `Olá! Gostaria de combinar a entrega do meu pedido na Lumena.
Pedido: N° ${String(pedido.value.id).padStart(8, '0')}
Valor: R$${formatPrice(totalPedido())}
Forma de pagamento: ${pedido.value.metodoPagamento || 'A combinar'}
Tipo de entrega: ${pedido.value.tipoEntrega || 'A combinar'}
Endereço: ${pedido.value.endereco || 'A combinar'}
Gostaria de combinar com você como será a entrega.`
        abrirWhatsApp(mensagem)
    }
    function efetuarPagamento() {
        if (!pedido.value || pedidoCancelado.value) return
        const mensagem = `Olá! Gostaria de efetuar o pagamento do meu pedido na Lumena.
Pedido: N° ${String(pedido.value.id).padStart(8, '0')}
Valor: R$${formatPrice(totalPedido())}
Forma de pagamento: ${pedido.value.metodoPagamento || 'A combinar'}
Gostaria de receber as informações para realizar o pagamento.`
        abrirWhatsApp(mensagem)
    }
    function abrirConfirmacao() {
        if (pedidoCancelado.value) return
        mostrarConfirmacao.value = true
    }
    function fecharConfirmacao() {
        mostrarConfirmacao.value = false
    }
    function cancelarPedido() {
        if (!pedido.value) return
        pedido.value.status = 'Cancelado'
        pedido.value.cancelado = true
        localStorage.setItem(`lumena-pedido-${pedido.value.id}`, JSON.stringify(pedido.value))
        if (authStore.userEmail) {
            const pedidosKey = `lumena-pedidos-${authStore.userEmail}`
            const pedidosSalvos = localStorage.getItem(pedidosKey)
            if (pedidosSalvos) {
                try {
                    const pedidos = JSON.parse(pedidosSalvos)
                    const pedidosAtualizados = pedidos.map(item =>
                        item.id === pedido.value.id
                            ? { ...item, status: 'Cancelado', cancelado: true }
                            : item
                    )
                    localStorage.setItem(pedidosKey, JSON.stringify(pedidosAtualizados))
                } catch (err) {
                    console.error('Erro ao atualizar pedido no perfil:', err)
                }
            }
        }
        mostrarConfirmacao.value = false
        mostrarSucesso.value = true
        setTimeout(() => {
            router.push({ name: 'perfil' })
        }, 1800)
    }
    function comprarNovamente() {
        if (!pedido.value?.itens?.length) {
            router.push('/')
            return
        }
        pedido.value.itens.forEach((item) => {
            const produto = item.produto
            const variacao = item.variacao
            if (!produto || !variacao) return
            bagStore.addToBag(
                {
                    id: variacao.id,
                    produtoId: produto.id,
                    nome: produto.nome,
                    tamanho: variacao.tamanho,
                    preco: Number(variacao.preco),
                    imagem: produto.imagem?.url || ''
                },
                Number(item.quantidade) || 1
            )
        })
        router.push({ name: 'sacola' })
    }
    function voltarInicio() {
        router.push('/')
    }
    return { combinarEntrega, efetuarPagamento, abrirConfirmacao, fecharConfirmacao, cancelarPedido, comprarNovamente, voltarInicio }
}
