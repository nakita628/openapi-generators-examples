import { os } from '@orpc/server'
import { GetEncryptionConfigResultSchema } from '../components'

export const postEncryptionConfig = os
  .route({
    method: 'POST',
    path: '/EncryptionConfig',
    description: 'Retrieves the current encryption configuration for X-Ray data.',
    successDescription: 'Success',
  })
  .output(GetEncryptionConfigResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
