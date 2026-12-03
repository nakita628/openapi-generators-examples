import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShippingsettingsCustomBatchRequestEntrySchema,
  ShippingsettingsCustomBatchResponseSchema,
} from '../components'

export const postShippingsettingsBatch = os
  .route({
    method: 'POST',
    path: '/shippingsettings/batch',
    tags: ['shippingsettings'],
    description:
      'Retrieves and updates the shipping settings of multiple accounts in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dryRun: z.stringbool().exactOptional(),
      entries: z
        .array(ShippingsettingsCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(ShippingsettingsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
