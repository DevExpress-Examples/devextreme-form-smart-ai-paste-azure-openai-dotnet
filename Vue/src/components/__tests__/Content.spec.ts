import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import FormContent from '../FormContent.vue';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(FormContent, { props: { text: 'count' } });
    expect(wrapper.find('.dx-widget').exists()).toBe(true);
  });
});
