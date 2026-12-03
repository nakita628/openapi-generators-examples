import { os } from '@orpc/server'

export const getSetting = os
  .route({
    method: 'GET',
    path: '/setting',
    tags: ['設定'],
    summary: 'Setting Get',
    description: '設定ページを返します。',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetting = os
  .route({
    method: 'POST',
    path: '/setting',
    tags: ['設定'],
    summary: 'Setting Post',
    description: '設定を更新します。',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
