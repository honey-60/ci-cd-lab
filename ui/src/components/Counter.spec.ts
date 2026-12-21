import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter.vue', () => {
    it('affiche la valeur initiale par défaut', () => {
        const wrapper = mount(Counter)

        expect(wrapper.get('[data-testid="count"]').text()).toBe('0')
        expect(wrapper.text()).toContain('Compteur')
    })

    it('accepte les props initialValue et label', () => {
        const wrapper = mount(Counter, {
            props: {
                initialValue: 5,
                label: 'Score',
            },
        })

        expect(wrapper.get('[data-testid="count"]').text()).toBe('5')
        expect(wrapper.text()).toContain('Score')
    })

    it('incrémente et émet change au clic sur le bouton', async () => {
        const wrapper = mount(Counter, {
            props: { initialValue: 2 },
        })

        await wrapper.get('button').trigger('click')

        expect(wrapper.get('[data-testid="count"]').text()).toBe('3')
        expect(wrapper.emitted('change')).toEqual([[3]])
    })
})