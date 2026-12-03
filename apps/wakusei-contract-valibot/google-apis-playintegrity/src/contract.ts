import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        packageName: v.string(),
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
        integrityToken: v.optional(v.pipe(v.string(), v.description('Encoded integrity token.'))),
      }),
    )
    .output(DecodeIntegrityTokenResponseSchema),
}
