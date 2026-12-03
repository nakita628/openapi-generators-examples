import { os } from '@orpc/server'
import { type } from 'arktype'
import { CustomAppSchema } from '../components'

export const postPlaycustomappV1AccountsAccountCustomApps = os
  .route({
    method: 'POST',
    path: '/playcustomapp/v1/accounts/{account}/customApps',
    tags: ['accounts'],
    description: 'Creates a new custom app.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      account: type('string'),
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
  .output(CustomAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
