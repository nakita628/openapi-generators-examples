import { os } from '@orpc/server'
import { EngineManifestSchema } from '../components'

export const getEngineManifest = os
  .route({
    method: 'GET',
    path: '/engine_manifest',
    tags: ['その他'],
    summary: 'Engine Manifest',
    description: 'エンジンマニフェストを取得します。',
    successDescription: 'Successful Response',
  })
  .output(EngineManifestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
