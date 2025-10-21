import LoginDemo from '@/components/LoginDemo/LoginDemo.vue';

export default {
  title: 'Demo/LoginDemo',
  component: LoginDemo,
};

export const Default = () => ({
  components: { LoginDemo },
  template: '<login-demo/>',
});
