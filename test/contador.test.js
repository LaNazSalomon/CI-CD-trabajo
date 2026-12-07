import assert from 'node:assert/strict'
import { test } from 'node:test'
import { useContador } from '../src/useContador.js'

test('el contador aumenta de uno en uno', () => {
  const { visitas, incrementar } = useContador()

  assert.equal(visitas.value, 0)
  incrementar()
  assert.equal(visitas.value, 1)
  incrementar()
  assert.equal(visitas.value, 2)
})

test('el contador disminuye sin bajar de cero', () => {
  const { visitas, incrementar, disminuir } = useContador()

  incrementar()
  incrementar()
  disminuir()
  assert.equal(visitas.value, 1)
  disminuir()
  assert.equal(visitas.value, 0)
  disminuir()
  assert.equal(visitas.value, 0)
})

test('el contador se reinicia a cero', () => {
  const { visitas, incrementar, reiniciar } = useContador()

  incrementar()
  incrementar()
  assert.equal(visitas.value, 2)
  reiniciar()
  assert.equal(visitas.value, 0)
})
