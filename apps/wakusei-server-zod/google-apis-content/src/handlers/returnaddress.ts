import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ReturnaddressCustomBatchRequestEntrySchema,
  ReturnaddressCustomBatchResponseSchema,
} from '../components'

export const postReturnaddressBatch = os
  .route({
    method: 'POST',
    path: '/returnaddress/batch',
    tags: ['returnaddress'],
    description: 'Batches multiple return address related calls in a single request.',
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
      entries: z
        .array(ReturnaddressCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(ReturnaddressCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
