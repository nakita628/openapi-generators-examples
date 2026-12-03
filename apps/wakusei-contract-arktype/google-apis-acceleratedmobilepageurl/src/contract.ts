import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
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
        'lookupStrategy?': type("'FETCH_LIVE_DOC' | 'IN_INDEX_DOC'").describe(
          'The lookup_strategy being requested.',
        ),
        'urls?': type('string[]').describe(
          'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
        ),
      }),
    )
    .output(BatchGetAmpUrlsResponseSchema),
}
