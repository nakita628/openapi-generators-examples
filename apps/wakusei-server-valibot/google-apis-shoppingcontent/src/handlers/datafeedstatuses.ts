import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DatafeedstatusesCustomBatchRequestEntrySchema,
  DatafeedstatusesCustomBatchResponseSchema,
} from '../components'

export const postDatafeedstatusesBatch = os
  .route({
    method: 'POST',
    path: '/datafeedstatuses/batch',
    tags: ['datafeedstatuses'],
    description: 'Gets multiple Merchant Center datafeed statuses in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      entries: v.optional(
        v.pipe(
          v.array(DatafeedstatusesCustomBatchRequestEntrySchema),
          v.description('The request entries to be processed in the batch.'),
        ),
      ),
    }),
  )
  .output(DatafeedstatusesCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
