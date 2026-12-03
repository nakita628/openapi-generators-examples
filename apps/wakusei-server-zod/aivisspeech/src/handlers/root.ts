import { os } from '@orpc/server'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['その他'],
    summary: 'Get Portal Page',
    description: 'ポータルページを返します。',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
