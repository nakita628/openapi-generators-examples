import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        packageName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        integrityToken: z
          .string()
          .meta({ description: 'Encoded integrity token.' })
          .exactOptional(),
      }),
    )
    .output(DecodeIntegrityTokenResponseSchema),
}
