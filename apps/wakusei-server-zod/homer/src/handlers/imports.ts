import { os } from '@orpc/server'
import { ImportResponseSchema } from '../components'

export const postImportsPcap = os
  .route({
    method: 'POST',
    path: '/imports/pcap',
    tags: ['Imports'],
    summary: 'Import PCAP',
    successStatus: 201,
    successDescription: 'Import completed',
  })
  .output(ImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
