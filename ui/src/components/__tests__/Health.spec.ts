import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Health from '../Health.vue'

describe('Health.vue', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  it('affiche le succès, appelle /api/health et lance les confettis', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        status: 'success',
        message: 'CI/CD Lab API is running',
        timestamp: '2026-12-21T12:00:00.000Z',
      }),
    })

    const wrapper = mount(Health, {
      props: { endpoint: '/api/health' },
    })

    await flushPromises()

    expect(fetchMock).toHaveBeenCalledWith('/api/health', {
      headers: { Accept: 'application/json' },
    })
    expect(wrapper.text()).toContain('CI/CD Lab API is running')
    expect(wrapper.classes()).toContain('is-ok')
    expect(wrapper.find('[data-testid="confetti"]').exists()).toBe(true)
  })

  it('affiche une erreur HTTP sans confettis si la réponse est 503', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 503,
    })

    const wrapper = mount(Health, {
      props: { endpoint: '/api/health' },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('HTTP 503')
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.find('[data-testid="confetti"]').exists()).toBe(false)
  })

  it('permet de relancer le test au clic sur Retester', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Network down')).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: 'success', message: 'Recovered' }),
    })

    const wrapper = mount(Health, {
      props: { endpoint: '/api/health' },
    })

    await flushPromises()
    expect(wrapper.classes()).toContain('is-error')

    await wrapper.find('button.health-btn').trigger('click')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(wrapper.text()).toContain('Recovered')
    expect(wrapper.classes()).toContain('is-ok')
  })
})
