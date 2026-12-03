import { os } from '@orpc/server'
import { type } from 'arktype'
import { TokeninfoSchema, UserinfoSchema } from '../components'

export const postOauth2V2Tokeninfo = os
  .route({
    method: 'POST',
    path: '/oauth2/v2/tokeninfo',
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
      'access_token?': type('string'),
      'id_token?': type('string'),
    }),
  )
  .output(TokeninfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2V2Userinfo = os
  .route({
    method: 'GET',
    path: '/oauth2/v2/userinfo',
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
