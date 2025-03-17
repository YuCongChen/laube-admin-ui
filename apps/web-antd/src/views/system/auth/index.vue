<script setup lang="ts">
import { AccessControl } from '@vben/access';
import { Page } from '@vben/common-ui';
import { useUserStore } from '@vben/stores';

import { Button, Card, message } from 'ant-design-vue';

import { getMenuTree, getRolePage, getUserPage } from '#/api';

const userStore = useUserStore();

const handleQueryMenu = async () => {
  try {
    await getMenuTree();
    message.success('查询菜单成功');
  } catch (error) {
    console.error(error);
  }
};

const handleQueryRole = async () => {
  try {
    await getRolePage({
      page: 1,
      pageSize: 10,
    });
    message.success('查询角色成功');
  } catch (error) {
    console.error(error);
  }
};

const handleQueryUser = async () => {
  try {
    await getUserPage({
      page: 1,
      pageSize: 10,
    });
    message.success('查询用户成功');
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <Page title="前端权限演示">
    <Card title="前端按钮权限演示">
      <template #title>
        <span class="font-semibold">当前角色:</span>
        <span class="text-primary mx-4 text-lg">
          {{ userStore.userRoles?.[0] }}
        </span>
      </template>

      <AccessControl :codes="['system:menu:create']" type="code">
        <Button class="mr-4" type="primary"> 新增菜单 仅管理员可见 </Button>
      </AccessControl>

      <AccessControl :codes="['system:role:create']" type="code">
        <Button class="mr-4" type="primary">
          新增角色 管理员与部门经理可见
        </Button>
      </AccessControl>

      <AccessControl :codes="['system:user:create']" type="code">
        <Button class="mr-4" type="primary"> 新增角色 所有角色可见 </Button>
      </AccessControl>
    </Card>

    <Card title="后端接口权限演示" style="margin-top: 20px">
      <template #title>
        <span class="font-semibold">当前角色:</span>
        <span class="text-primary mx-4 text-lg">
          {{ userStore.userRoles?.[0] }}
        </span>
      </template>

      <Button class="mr-4" type="primary" @click="handleQueryMenu">
        查询菜单 仅管理员可访问
      </Button>

      <Button class="mr-4" type="primary" @click="handleQueryRole">
        查询角色 管理员与部门经理可访问
      </Button>

      <Button class="mr-4" type="primary" @click="handleQueryUser">
        查询用户 所有角色可访问
      </Button>
    </Card>
  </Page>
</template>
