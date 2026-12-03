import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { TokeninfoSchema, UserinfoSchema } from './components'

export const contract = {
  postOauth2V2Tokeninfo: oc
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
    .output(TokeninfoSchema),
  getOauth2V2Userinfo: oc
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
    .output(UserinfoSchema),
  getUserinfoV2Me: oc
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
    .output(UserinfoSchema),
}
