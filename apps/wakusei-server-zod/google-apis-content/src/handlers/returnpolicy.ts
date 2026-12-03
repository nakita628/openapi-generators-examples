import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ReturnpolicyCustomBatchRequestEntrySchema,
  ReturnpolicyCustomBatchResponseSchema,
} from '../components'

export const postReturnpolicyBatch = os
  .route({
    method: 'POST',
    path: '/returnpolicy/batch',
    tags: ['returnpolicy'],
    description: 'Batches multiple return policy related calls in a single request.',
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
        .array(ReturnpolicyCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(ReturnpolicyCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
