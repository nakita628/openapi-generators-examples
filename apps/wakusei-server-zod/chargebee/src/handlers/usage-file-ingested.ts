import { os } from '@orpc/server'
import { UsageFileIngestedEventSchema } from '../components'

export const postUsageFileIngested = os
  .route({
    method: 'POST',
    path: '/usage_file_ingested',
    summary: 'Triggered when a usage file is ingested',
    successDescription: 'Webhook received successfully',
  })
  .input(UsageFileIngestedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
