/**
 * Utilidades de validación
 */

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const phoneRegex = /^[+]?[0-9]{9,15}$/

export const validators = {
  required: (value: any) => {
    if (value === null || value === undefined || value === '') {
      return 'Este campo es obligatorio'
    }
    return null
  },

  email: (value: string) => {
    if (!value) return null
    if (!emailRegex.test(value)) {
      return 'Ingresa un email válido'
    }
    return null
  },

  minLength: (min: number) => (value: string) => {
    if (!value) return null
    if (value.length < min) {
      return `Debe tener al menos ${min} caracteres`
    }
    return null
  },

  maxLength: (max: number) => (value: string) => {
    if (!value) return null
    if (value.length > max) {
      return `Debe tener máximo ${max} caracteres`
    }
    return null
  },

  phone: (value: string) => {
    if (!value) return null
    if (!phoneRegex.test(value)) {
      return 'Ingresa un teléfono válido'
    }
    return null
  },

  url: (value: string) => {
    if (!value) return null
    try {
      new URL(value)
      return null
    } catch {
      return 'Ingresa una URL válida'
    }
  },

  numeric: (value: any) => {
    if (value === null || value === undefined || value === '') return null
    if (isNaN(Number(value))) {
      return 'Debe ser un número válido'
    }
    return null
  },

  min: (min: number) => (value: number | string | null | undefined) => {
    if (value === null || value === undefined || value === '') return null
    if (Number(value) < min) {
      return `Debe ser mayor o igual a ${min}`
    }
    return null
  },

  max: (max: number) => (value: number | string | null | undefined) => {
    if (value === null || value === undefined || value === '') return null
    if (Number(value) > max) {
      return `Debe ser menor o igual a ${max}`
    }
    return null
  }
}

export const validateField = (value: any, rules: Array<(value: any) => string | null>): string | null => {
  for (const rule of rules) {
    const error = rule(value)
    if (error) return error
  }
  return null
}

export const validateForm = (data: Record<string, any>, rules: Record<string, Array<(value: any) => string | null>>): Record<string, string> => {
  const errors: Record<string, string> = {}
  
  for (const field in rules) {
    const error = validateField(data[field], rules[field])
    if (error) {
      errors[field] = error
    }
  }
  
  return errors
}
