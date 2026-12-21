<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

interface HealthResponse {
  status: string
  message?: string
  timestamp?: string
}

interface ConfettiPiece {
  id: number
  left: number
  delay: number
  duration: number
  color: string
  size: number
  rotation: number
}

const props = withDefaults(
  defineProps<{
    endpoint?: string
    autoCheck?: boolean
  }>(),
  {
    endpoint: '',
    autoCheck: true,
  }
)

const status = ref<'idle' | 'loading' | 'ok' | 'error'>('idle')
const message = ref<string>('En attente de vérification')
const latencyMs = ref<number | null>(null)
const confetti = ref<ConfettiPiece[]>([])

const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6']

const resolvedUrl = computed(() => {
  if (props.endpoint) return props.endpoint
  return '/api/health'
})

function launchConfetti(): void {
  confetti.value = Array.from({ length: 36 }, (_, index) => ({
    id: Date.now() + index,
    left: Math.random() * 100,
    delay: Math.random() * 0.35,
    duration: 1.4 + Math.random() * 1.1,
    color: colors[index % colors.length],
    size: 6 + Math.random() * 6,
    rotation: Math.random() * 360,
  }))

  window.setTimeout(() => {
    confetti.value = []
  }, 2800)
}

async function checkHealth(): Promise<void> {
  status.value = 'loading'
  message.value = 'Vérification en cours...'
  const start = performance.now()

  try {
    const response = await fetch(resolvedUrl.value, {
      headers: { Accept: 'application/json' },
    })

    latencyMs.value = Math.round(performance.now() - start)

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = (await response.json()) as HealthResponse
    status.value = 'ok'
    message.value = data.message ?? `API opérationnelle (${data.status})`
    launchConfetti()
  } catch (error) {
    latencyMs.value = Math.round(performance.now() - start)
    status.value = 'error'
    message.value = error instanceof Error ? `Erreur : ${error.message}` : 'Erreur de connexion API'
  }
}

onMounted(() => {
  if (props.autoCheck) {
    void checkHealth()
  }
})
</script>

<template>
  <section class="health-card" :class="`is-${status}`" aria-live="polite">
    <div v-if="confetti.length" class="confetti-layer" data-testid="confetti" aria-hidden="true">
      <span
        v-for="piece in confetti"
        :key="piece.id"
        class="confetti-piece"
        :style="{
          left: `${piece.left}%`,
          width: `${piece.size}px`,
          height: `${piece.size * 0.6}px`,
          backgroundColor: piece.color,
          animationDelay: `${piece.delay}s`,
          animationDuration: `${piece.duration}s`,
          transform: `rotate(${piece.rotation}deg)`,
        }"
      />
    </div>

    <div class="health-header">
      <span class="dot" />
      <strong>Santé API</strong>
      <span v-if="latencyMs !== null" class="latency">{{ latencyMs }} ms</span>
    </div>

    <p class="health-message">{{ message }}</p>
    <code class="health-url">{{ resolvedUrl }}</code>

    <button type="button" class="health-btn" :disabled="status === 'loading'" @click="checkHealth">
      {{ status === 'loading' ? 'Test...' : 'Retester' }}
    </button>
  </section>
</template>

<style scoped>
.health-card {
  position: relative;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  background: #ffffff;
  max-width: 420px;
}

.health-card.is-ok {
  border-color: #22c55e;
}

.health-card.is-error {
  border-color: #ef4444;
}

.health-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #94a3b8;
}

.is-loading .dot {
  background: #f59e0b;
}

.is-ok .dot {
  background: #22c55e;
}

.is-error .dot {
  background: #ef4444;
}

.latency {
  margin-left: auto;
  font-size: 0.8rem;
  color: #64748b;
}

.health-message {
  margin: 0.5rem 0 0.25rem;
  font-weight: 500;
}

.health-url {
  display: block;
  font-size: 0.78rem;
  color: #475569;
  margin-bottom: 0.75rem;
}

.health-btn {
  border: 0;
  border-radius: 8px;
  padding: 0.45rem 0.85rem;
  background: #0f172a;
  color: #ffffff;
  cursor: pointer;
}

.health-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.confetti-layer {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.confetti-piece {
  position: absolute;
  top: -12px;
  border-radius: 2px;
  animation-name: confetti-fall;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes confetti-fall {
  0% {
    top: -12px;
    opacity: 1;
  }
  100% {
    top: 110%;
    opacity: 0;
    transform: translateY(20px) rotate(720deg);
  }
}
</style>
