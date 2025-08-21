/**
 * Composable para manejar confirmaciones
 */
export function useConfirm() {
  const confirm = (message: string): Promise<boolean> => {
    return new Promise((resolve) => {
      const result = window.confirm(message)
      resolve(result)
    })
  }

  const confirmAsync = async (
    message: string,
    onConfirm?: () => Promise<void> | void,
    onCancel?: () => void
  ): Promise<boolean> => {
    const confirmed = await confirm(message)
    
    if (confirmed && onConfirm) {
      await onConfirm()
    } else if (!confirmed && onCancel) {
      onCancel()
    }
    
    return confirmed
  }

  return {
    confirm,
    confirmAsync
  }
}
