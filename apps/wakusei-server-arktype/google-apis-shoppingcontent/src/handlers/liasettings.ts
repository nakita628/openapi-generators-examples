import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LiasettingsCustomBatchRequestEntrySchema,
  LiasettingsCustomBatchResponseSchema,
  LiasettingsListPosDataProvidersResponseSchema,
} from '../components'

export const postLiasettingsBatch = os
  .route({
    method: 'POST',
    path: '/liasettings/batch',
    tags: ['liasettings'],
    description:
      'Retrieves and/or updates the LIA settings of multiple accounts in a single request.',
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
      'entries?': type(LiasettingsCustomBatchRequestEntrySchema)
        .array()
        .describe('The request entries to be processed in the batch.'),
    }),
  )
  .output(LiasettingsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiasettingsPosdataproviders = os
  .route({
    method: 'GET',
    path: '/liasettings/posdataproviders',
    tags: ['liasettings'],
    description:
      'Retrieves the list of POS data providers that have active settings for the all eiligible countries.',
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
    }),
  )
  .output(LiasettingsListPosDataProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
