import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DatafeedsCustomBatchRequestEntrySchema,
  DatafeedsCustomBatchResponseSchema,
} from '../components'

export const postDatafeedsBatch = os
  .route({
    method: 'POST',
    path: '/datafeeds/batch',
    tags: ['datafeeds'],
    description:
      'Deletes, fetches, gets, inserts and updates multiple datafeeds in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entries?': type(DatafeedsCustomBatchRequestEntrySchema)
        .array()
        .describe('The request entries to be processed in the batch.'),
    }),
  )
  .output(DatafeedsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
