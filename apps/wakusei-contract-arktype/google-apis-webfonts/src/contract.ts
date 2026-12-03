import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { WebfontListSchema } from './components'

export const contract = {
  getV1Webfonts: oc
    .route({
      method: 'GET',
      path: '/v1/webfonts',
      tags: ['webfonts'],
      description:
        'Retrieves the list of fonts currently served by the Google Fonts Developer API.',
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
        'capability?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'CAPABILITY_UNSPECIFIED' | 'WOFF2' | 'VF'").array(),
        ),
        'family?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type("'SORT_UNDEFINED' | 'ALPHA' | 'DATE' | 'POPULARITY' | 'STYLE' | 'TRENDING'"),
        'subset?': type('string'),
      }),
    )
    .output(WebfontListSchema),
}
