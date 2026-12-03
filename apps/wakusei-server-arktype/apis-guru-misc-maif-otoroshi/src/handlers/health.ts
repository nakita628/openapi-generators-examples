import { os } from '@orpc/server'
import { OtoroshiHealthSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['health'],
    summary: 'Return current Otoroshi health',
    description: 'Import the full state of Otoroshi as a file',
    successDescription: 'Successful operation',
  })
  .output(OtoroshiHealthSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
