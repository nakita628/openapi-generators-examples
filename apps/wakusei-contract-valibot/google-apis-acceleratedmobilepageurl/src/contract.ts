import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        lookupStrategy: v.optional(
          v.pipe(
            v.picklist(['FETCH_LIVE_DOC', 'IN_INDEX_DOC']),
            v.description('The lookup_strategy being requested.'),
          ),
        ),
        urls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
            ),
          ),
        ),
      }),
    )
    .output(BatchGetAmpUrlsResponseSchema),
}
