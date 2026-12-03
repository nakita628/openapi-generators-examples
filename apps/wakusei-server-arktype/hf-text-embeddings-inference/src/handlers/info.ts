import { os } from '@orpc/server'
import { InfoSchema } from '../components'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['Text Embeddings Inference'],
    summary: 'Text Embeddings Inference endpoint info',
    successDescription: 'Served model info',
  })
  .output(InfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
