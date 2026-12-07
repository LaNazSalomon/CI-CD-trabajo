<script setup>
import { useContador } from './useContador.js'

const { visitas, incrementar, disminuir, reiniciar } = useContador()
</script>

<template>
  <main class="demo">
    <header class="demo-header">
      <div class="marca">
        <span class="terminal" aria-hidden="true">›_</span>
        DevOps Demo
      </div>
      <span class="entorno" lang="en">Production</span>
    </header>

    <section class="contador" aria-labelledby="titulo">
      <h1 id="titulo">Contador de visitas</h1>
      <p>Demostración de despliegue continuo Funcionando (Me pase de tiempo xddd)</p>

      <output aria-label="Visitas">{{ visitas }}</output>

      <div class="controles">
        <button type="button" aria-label="Disminuir" :disabled="visitas === 0" @click="disminuir">
          <span aria-hidden="true">−</span>
        </button>
        <button type="button" class="incrementar" @click="incrementar">Incrementar</button>
        <button type="button" aria-label="Reiniciar" @click="reiniciar">
          <span class="reiniciar" aria-hidden="true">⟲</span>
        </button>
      </div>
    </section>

    <dl class="datos">
      <div>
        <dt>Versión</dt>
        <dd>2.0.0</dd>
      </div>
      <div>
        <dt>Servidor</dt>
        <dd>Debian 13</dd>
      </div>
      <div>
        <dt>Despliegue</dt>
        <dd>Docker</dd>
      </div>
    </dl>
  </main>
</template>

<style>
:root {
  font-family: system-ui, sans-serif;
  color-scheme: dark;
  color: #eeeef0;
  background: #101010;
  --muted: #cacbd0;
  --mint: #65d9af;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 26px 24px;
}

.demo {
  max-width: 1002px;
  margin: 0 auto;
  padding: 28px 26px;
  background: #111827;
  border: 1px solid #333;
  border-radius: 20px;
}

.demo-header,
.marca,
.controles {
  display: flex;
  align-items: center;
}

.demo-header {
  justify-content: space-between;
  gap: 12px;
}

.marca {
  gap: 14px;
  font-size: 1.3125rem;
  font-weight: 700;
}

.terminal {
  display: grid;
  width: 16px;
  height: 16px;
  place-content: center;
  border: 2px solid var(--mint);
  border-radius: 4px;
  color: var(--mint);
  font: 700 10px/1 monospace;
}

.entorno {
  padding: 2px 10px;
  border-radius: 999px;
  color: #20d874;
  background: #103128;
}

.contador {
  padding: 38px 0 46px;
  text-align: center;
}

h1 {
  margin: 0;
  font-size: 1.6875rem;
}

.contador p {
  margin: 15px 0 12px;
  color: var(--muted);
  font-size: 1.1875rem;
}

output {
  display: block;
  margin-bottom: 14px;
  color: var(--mint);
  font-size: clamp(2.75rem, 9vw, 3.875rem);
  font-weight: 700;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.controles {
  justify-content: center;
  gap: 8px;
}

button {
  display: grid;
  min-width: 56px;
  min-height: 47px;
  padding: 0 20px;
  place-items: center;
  border: 1px solid #505662;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font: inherit;
  font-size: 1.1875rem;
  cursor: pointer;
}

button:not(.incrementar) {
  width: 65px;
  padding: 0;
}

.incrementar {
  border-color: #303030;
  background: #303030;
}

.reiniciar {
  font-size: 1.6rem;
  line-height: 1;
}

button:enabled:hover {
  border-color: var(--mint);
  color: var(--mint);
}

button:focus-visible {
  outline: 2px solid var(--mint);
  outline-offset: 3px;
}

button:disabled {
  opacity: 0.8;
  cursor: default;
}

.datos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 0;
  padding-top: 30px;
  border-top: 1px solid #384253;
}

.datos dt {
  color: var(--muted);
  font-size: 1.125rem;
}

.datos dd {
  margin: 2px 0 0;
  font-size: 1.3125rem;
  font-weight: 700;
}

@media (max-width: 480px) {
  body {
    padding: 12px;
  }

  .demo {
    padding: 20px 16px;
  }

  .marca {
    gap: 8px;
    font-size: 1.125rem;
  }

  .incrementar {
    padding-inline: 12px;
  }

  .datos {
    gap: 8px;
  }

  .datos dt,
  .datos dd {
    font-size: 0.9375rem;
  }
}
</style>
