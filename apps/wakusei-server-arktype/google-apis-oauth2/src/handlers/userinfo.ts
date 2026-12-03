import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserinfoSchema } from '../components'

export const getUserinfoV2Me = os
  .route({
    method: 'GET',
    path: '/userinfo/v2/me',
    tags: ['userinfo'],
    successDescription: 'Successful response',
  })
  .input(
    type({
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
  .output(UserinfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
