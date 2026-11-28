import { ref } from 'vue'
export function useBagActions(bagStore) {
    const remove = ref(false)
    const itemToRemove = ref(null)
    const removeMessage = ref(false)
    const bagError = ref('')
    const processing = ref(false)
    function formatPrice(value) {
        return Number(value || 0).toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })
    }
    async function removerItem(item) {
        if (processing.value) return
        bagError.value = ''
        if (item.quantidade === 1) {
            itemToRemove.value = item
            remove.value = true
        } else {
            processing.value = true
            try {
                await bagStore.decreaseQuantity(item.id)
            } catch (error) {
                bagError.value = 'Não foi possível atualizar a quantidade.'
                console.error(error)
            } finally {
                processing.value = false
            }
        }
    }
    async function confirmarRemocao() {
        if (!itemToRemove.value || processing.value) return
        processing.value = true
        bagError.value = ''
        try {
            await bagStore.removeFromBag(itemToRemove.value.id)
            remove.value = false
            itemToRemove.value = null
            removeMessage.value = true
            setTimeout(() => {
                removeMessage.value = false
            }, 4000)
        } catch (error) {
            bagError.value = 'Não foi possível remover o item da sacola.'
            console.error(error)
        } finally {
            processing.value = false
        }
    }
    function cancelarRemocao() {
        if (processing.value) return
        remove.value = false
        itemToRemove.value = null
    }
    async function aumentarQuantidade(id) {
        if (processing.value) return
        processing.value = true
        bagError.value = ''
        try {
            await bagStore.increaseQuantity(id)
        } catch (error) {
            bagError.value = 'Não foi possível aumentar a quantidade.'
            console.error(error)
        } finally {
            processing.value = false
        }
    }
    return { remove, itemToRemove, removeMessage, bagError, processing, formatPrice, removerItem, confirmarRemocao, cancelarRemocao, aumentarQuantidade }
}
