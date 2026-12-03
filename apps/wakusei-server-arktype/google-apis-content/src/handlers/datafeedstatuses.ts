import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'entries?': type(DatafeedstatusesCustomBatchRequestEntrySchema)
        .array()
        .describe('The request entries to be processed in the batch.'),
    }),
  )
  .output(DatafeedstatusesCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
