import { os } from '@orpc/server'
import * as v from 'valibot'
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
      inspectionUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. URL to inspect. Must be under the property specified in "site_url".',
          ),
        ),
      ),
      languageCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
          ),
        ),
      ),
      siteUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
          ),
        ),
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
      requestScreenshot: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not screenshot is requested. Default is false.'),
        ),
      ),
      url: v.optional(v.pipe(v.string(), v.description('URL for inspection.'))),
    }),
  )
  .output(RunMobileFriendlyTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
