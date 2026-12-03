import { os } from '@orpc/server'
import * as v from 'valibot'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['その他'],
    summary: 'Version',
    description: 'エンジンのバージョンを取得します。',
    successDescription: 'Successful Response',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
