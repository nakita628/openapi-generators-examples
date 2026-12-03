import { os } from '@orpc/server'
import { ImportAddressRequestSchema, ImportAddressSchema } from '../components'

export const postImportAddress = os
  .route({
    method: 'POST',
    path: '/importAddress',
    tags: ['Address Requests'],
    summary: 'importAddress',
    description: 'Returns all ethereum addresses created with an account.',
  })
  .input(ImportAddressRequestSchema)
  .output(ImportAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
