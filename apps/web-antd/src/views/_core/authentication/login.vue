<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';
import type { BasicOption } from '@vben/types';

import { computed } from 'vue';

import { AuthenticationLogin, z } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { useAuthStore } from '#/store';

defineOptions({ name: 'Login' });

const authStore = useAuthStore();

const MOCK_USER_OPTIONS: BasicOption[] = [
  {
    label: '管理员',
    value: 'admin',
  },
  {
    label: '部门经理',
    value: 'alice',
  },
  {
    label: '普通用户',
    value: 'bob',
  },
];

const formSchema = computed((): VbenFormSchema[] => {
  return [
    {
      component: 'VbenSelect',
      componentProps: {
        options: MOCK_USER_OPTIONS,
        placeholder: $t('authentication.selectAccount'),
      },
      fieldName: 'selectAccount',
      label: $t('authentication.selectAccount'),
      dependencies: {
        trigger(values, form) {
          if (values.selectAccount) {
            const findUser = MOCK_USER_OPTIONS.find(
              (item) => item.value === values.selectAccount,
            );
            switch (findUser?.value) {
              case 'admin': {
                form.setValues({
                  password: '123456',
                  username: 'admin',
                });

                break;
              }
              case 'alice': {
                form.setValues({
                  password: '123456',
                  username: 'alice',
                });

                break;
              }
              case 'bob': {
                form.setValues({
                  password: '123456',
                  username: 'bob',
                });

                break;
              }
            }
          }
        },
        triggerFields: ['selectAccount'],
      },
      rules: z
        .string()
        .min(1, { message: $t('authentication.selectAccount') })
        .optional()
        .default('admin'),
    },
    {
      component: 'VbenInput',
      componentProps: {
        placeholder: $t('authentication.usernameTip'),
      },
      fieldName: 'username',
      disabled: true,
      label: $t('authentication.username'),
      rules: z.string().min(1, { message: $t('authentication.usernameTip') }),
    },
    {
      component: 'VbenInputPassword',
      componentProps: {
        placeholder: $t('authentication.password'),
      },
      fieldName: 'password',
      disabled: true,
      label: $t('authentication.password'),
      rules: z.string().min(1, { message: $t('authentication.passwordTip') }),
    },
  ];
});
</script>

<template>
  <AuthenticationLogin
    :form-schema="formSchema"
    :show-remember-me="false"
    :show-register="false"
    :show-forget-password="false"
    :show-third-party-login="false"
    :show-code-login="false"
    :show-qrcode-login="false"
    :loading="authStore.loginLoading"
    @submit="authStore.authLogin"
  />
</template>
