import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { PagespeedApiPagespeedResponseV5Schema } from './components'

export const contract = {
  getPagespeedonlineV5RunPagespeed: oc
    .route({
      method: 'GET',
      path: '/pagespeedonline/v5/runPagespeed',
      tags: ['pagespeedapi'],
      description:
        'Runs PageSpeed analysis on the page at the specified URL, and returns PageSpeed scores, a list of suggestions to make that page faster, and other information.',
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
        url: type('string'),
        'captchaToken?': type('string'),
        'category?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'CATEGORY_UNSPECIFIED' | 'ACCESSIBILITY' | 'BEST_PRACTICES' | 'PERFORMANCE' | 'PWA' | 'SEO'",
          ).array(),
        ),
        'locale?': type('string'),
        'strategy?': type("'STRATEGY_UNSPECIFIED' | 'DESKTOP' | 'MOBILE'"),
        'utm_campaign?': type('string'),
        'utm_source?': type('string'),
      }),
    )
    .output(PagespeedApiPagespeedResponseV5Schema),
}
