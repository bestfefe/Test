<template>
  <div class="login-demo">
    <a-card title="接口登录 Demo" :bordered="false" class="card">
      <div class="form">
        <a-input
          v-model="userId"
          class="userId"
          placeholder="请输入 UserID"
          allow-clear
        />
        <a-input
          v-model="code"
          class="code"
          placeholder="请输入 code"
          allow-clear
        />
        <a-button
          type="primary"
          long
          class="login-btn"
          :loading="loading"
          @click="handleLogin"
        >
          登录
        </a-button>
      </div>
    </a-card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { Message } from '@arco-design/web-vue';

const userId = ref('');
const code = ref('');
const loading = ref(false);

const handleLogin = async () => {
  if (!userId.value) {
    Message.warning('请输入 UserID');
    return;
  }
  if (!code.value) {
    Message.warning('请输入 code');
    return;
  }

  loading.value = true;

  try {
    const res = await axios.post(
      'https://erp-dev.nbrowan.com/api/userSystem/login',
      {
        weChatUserId: userId.value,
        code: code.value,
      }
    );
    console.log('接口返回：', res.data);
    if (res.data.success) {
      Message.success('登录成功');
      localStorage.setItem('token', res.data.data);
    } else {
      Message.error(res.data.message || '登录失败');
    }
  } catch (err) {
    Message.error('请求失败，请检查网络或接口');
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-demo {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}
.code {
  width: 300px;
}
.userId {
  width: 300px;
}
</style>
