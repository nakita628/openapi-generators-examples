import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCoreVersions = os
  .route({
    method: 'GET',
    path: '/core_versions',
    tags: ['その他'],
    summary: 'Core Versions',
    description: '利用可能なコアのバージョン一覧を取得します。',
    successDescription: 'Successful Response',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
