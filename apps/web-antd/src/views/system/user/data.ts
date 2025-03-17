import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { z } from '#/adapter/form';
import { getRoleList } from '#/api';

export function useFormSchema() {
  return [
    {
      component: 'Input',
      fieldName: 'username',
      label: '用户名',
      rules: 'required',
      labelWidth: 80,
    },
    {
      component: 'InputPassword',
      fieldName: 'password',
      label: '密码',
      labelWidth: 80,
    },
    {
      component: 'Input',
      fieldName: 'realName',
      label: '真实姓名',
      rules: 'required',
      labelWidth: 80,
    },
    {
      component: 'ApiSelect',
      componentProps: {
        api: getRoleList,
        labelField: 'name',
        valueField: 'id',
        mode: 'multiple',
      },
      fieldName: 'roleIds',
      label: '角色',
      labelWidth: 80,
    },
    {
      component: 'Input',
      fieldName: 'phone',
      label: '手机号',
      rules: z.string().regex(/^1[3-9]\d{9}$/, '请输入正确的手机号'),
      labelWidth: 80,
    },
    {
      component: 'Input',
      fieldName: 'email',
      label: '邮箱',
      rules: z.string().email('请输入正确的邮箱'),
      labelWidth: 80,
    },
    {
      component: 'RadioGroup',
      componentProps: {
        buttonStyle: 'solid',
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
        optionType: 'button',
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      labelWidth: 80,
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: '备注',
      labelWidth: 80,
    },
  ];
}

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'username',
      label: '用户名',
      labelWidth: 80,
    },
    {
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      fieldName: 'status',
      label: '状态',
      labelWidth: 80,
    },
    {
      component: 'RangePicker',
      fieldName: 'createTime',
      label: '创建时间',
      labelWidth: 80,
    },
  ];
}

export function useColumns(): VxeTableGridOptions['columns'] {
  return [
    {
      field: 'username',
      title: '用户名',
      width: 200,
    },
    {
      field: 'status',
      title: '状态',
      width: 100,
      slots: { default: 'status' },
    },
    {
      field: 'realName',
      title: '真实姓名',
      width: 200,
    },
    {
      field: 'phone',
      title: '手机号',
      width: 200,
    },
    {
      field: 'email',
      title: '邮箱',
      width: 200,
    },
    {
      field: 'remark',
      minWidth: 200,
      title: '备注',
    },
    {
      field: 'createdAt',
      title: '创建时间',
      width: 200,
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
      width: 200,
    },
  ];
}
