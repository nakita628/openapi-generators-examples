import { oc } from '@orpc/contract'
import * as z from 'zod'
import { GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema } from './components'

export const contract = {
  getV1beta1ParentActivitiesQuery: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/activities:query',
      tags: ['projects'],
      description: 'Queries policy activities on GCP resources.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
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
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema),
}
