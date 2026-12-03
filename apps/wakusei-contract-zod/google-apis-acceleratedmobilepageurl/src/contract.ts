import { oc } from '@orpc/contract'
import * as z from 'zod'
import { BatchGetAmpUrlsResponseSchema } from './components'

export const contract = {
  postV1AmpUrlsBatchGet: oc
    .route({
      method: 'POST',
      path: '/v1/ampUrls:batchGet',
      tags: ['ampUrls'],
      description:
        'Returns AMP URL(s) and equivalent [AMP Cache URL(s)](/amp/cache/overview#amp-cache-url-format).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        lookupStrategy: z
          .enum(['FETCH_LIVE_DOC', 'IN_INDEX_DOC'])
          .meta({ description: 'The lookup_strategy being requested.' })
          .exactOptional(),
        urls: z
          .array(z.string())
          .meta({
            description:
              'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
          })
          .exactOptional(),
      }),
    )
    .output(BatchGetAmpUrlsResponseSchema),
}
