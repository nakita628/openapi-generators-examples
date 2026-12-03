import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DecodeIntegrityTokenResponseSchema } from './components'

export const contract = {
  postV1PackageNameDecodeIntegrityToken: oc
    .route({
      method: 'POST',
      path: '/v1/{packageName}:decodeIntegrityToken',
      tags: ['v1'],
      description: 'Decodes the integrity token and returns the token payload.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        packageName: type('string'),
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
        'integrityToken?': type('string').describe('Encoded integrity token.'),
      }),
    )
    .output(DecodeIntegrityTokenResponseSchema),
}
