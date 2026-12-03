import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccounttaxCustomBatchRequestEntrySchema,
  AccounttaxCustomBatchResponseSchema,
} from '../components'

export const postAccounttaxBatch = os
  .route({
    method: 'POST',
    path: '/accounttax/batch',
    tags: ['accounttax'],
    description: 'Retrieves and updates tax settings of multiple accounts in a single request.',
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
      dryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      entries: v.optional(
        v.pipe(
          v.array(AccounttaxCustomBatchRequestEntrySchema),
          v.description('The request entries to be processed in the batch.'),
        ),
      ),
    }),
  )
  .output(AccounttaxCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
