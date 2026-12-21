// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ColorCard from '../../src/components/ColorCard.vue';

describe('Компонент ColorCard', () => {
    it('Принимает цвет через props', () => {
        const hex = '#ff0000';

        const wrapper = mount(ColorCard, {
            props: { hex }
        });

        expect(wrapper.props('hex')).toBe(hex);
    });

    it('Отображает HEX в верхнем регистре', () => {
        const hex = '#abcdef';

        const wrapper = mount(ColorCard, {
            props: { hex }
        });

        expect(wrapper.get('p').text()).toBe('#ABCDEF');
    });

    it('Отображает правильный цвет карточки', () => {
        const hex = '#ff0000';

        const wrapper = mount(ColorCard, {
            props: { hex }
        });

        expect(
            wrapper.get('.preview').element.style.backgroundColor
        ).toBe('rgb(255, 0, 0)');
    });

    it('Обновляет вычисляемое значение при изменении props', async () => {
        const wrapper = mount(ColorCard, {
            props: { hex: '#ff0000' }
        });

        await wrapper.setProps({ hex: '#abcdef' });

        expect(wrapper.get('p').text()).toBe('#ABCDEF');
    });

    it('Скрывает кнопки без разрешения редактирования', () => {
        const props = { hex: '#ff0000', editable: false };

        const wrapper = mount(ColorCard, { props });

        expect(wrapper.findAll('button')).toHaveLength(0);
    });

    it('Отображает кнопки при разрешении редактирования', () => {
        const props = { hex: '#ff0000', editable: true };

        const wrapper = mount(ColorCard, { props });

        expect(wrapper.findAll('button')).toHaveLength(2);
    });

    it('Вызывает событие edit при нажатии кнопки', async () => {
        const wrapper = mount(ColorCard, {
            props: { hex: '#ff0000', editable: true }
        });

        await wrapper.findAll('button')[0].trigger('click');

        expect(wrapper.emitted('edit')).toEqual([[]]);
    });

    it('Вызывает событие remove при нажатии кнопки', async () => {
        const wrapper = mount(ColorCard, {
            props: { hex: '#ff0000', editable: true }
        });

        await wrapper.findAll('button')[1].trigger('click');

        expect(wrapper.emitted('remove')).toEqual([[]]);
    });
});