import { os } from '@orpc/server'
import { type } from 'arktype'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['その他'],
    summary: 'Version',
    description: 'エンジンのバージョンを取得します。',
    successDescription: 'Successful Response',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
