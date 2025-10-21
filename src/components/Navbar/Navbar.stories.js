import Navbar from './Navbar.vue';

export default {
  title: 'Components/Navbar',
  component: Navbar,
};

const Template = (args) => ({
  components: { Navbar },
  setup() {
    return { args };
  },
  template: '<Navbar v-bind="args" />',
});

export const Default = Template.bind({});
Default.args = {};
