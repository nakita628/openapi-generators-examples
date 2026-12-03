import { os } from '@orpc/server'
import { ExportAddressRequestSchema, ExportAddressSchema } from '../components'

export const postExportAddress = os
  .route({
    method: 'POST',
    path: '/exportAddress',
    tags: ['Address Requests'],
    summary: 'exportAddress',
    description: 'Returns all ethereum addresses created with an account.',
  })
  .input(ExportAddressRequestSchema)
  .output(ExportAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
