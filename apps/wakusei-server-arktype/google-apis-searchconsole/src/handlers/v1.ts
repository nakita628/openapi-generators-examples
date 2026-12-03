import { os } from '@orpc/server'
import { type } from 'arktype'
import { InspectUrlIndexResponseSchema, RunMobileFriendlyTestResponseSchema } from '../components'

export const postV1UrlInspectionIndexInspect = os
  .route({
    method: 'POST',
    path: '/v1/urlInspection/index:inspect',
    tags: ['urlInspection'],
    description: 'Index inspection.',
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
      'inspectionUrl?': type('string').describe(
        'Required. URL to inspect. Must be under the property specified in "site_url".',
      ),
      'languageCode?': type('string').describe(
        'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
      ),
      'siteUrl?': type('string').describe(
        'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
      ),
    }),
  )
  .output(InspectUrlIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1UrlTestingToolsMobileFriendlyTestRun = os
  .route({
    method: 'POST',
    path: '/v1/urlTestingTools/mobileFriendlyTest:run',
    tags: ['urlTestingTools'],
    description: 'Runs Mobile-Friendly Test for a given URL.',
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
      'requestScreenshot?': type('boolean').describe(
        'Whether or not screenshot is requested. Default is false.',
      ),
      'url?': type('string').describe('URL for inspection.'),
    }),
  )
  .output(RunMobileFriendlyTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
