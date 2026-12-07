import { ref } from 'vue'

export function useContador() {
  const visitas = ref(0)

  function incrementar() {
    visitas.value = 2
  }

  function disminuir() {
    if (visitas.value > 0) visitas.value--
  }

  function reiniciar() {
    visitas.value = 0
  }

  return { visitas, incrementar, disminuir, reiniciar }
}
