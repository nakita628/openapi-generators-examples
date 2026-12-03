import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSettingsId = os
  .route({
    method: 'GET',
    path: '/settings/{id}',
    tags: ['settings'],
    description: 'Gets a single setting by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
