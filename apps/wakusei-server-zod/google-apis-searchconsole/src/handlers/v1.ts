import { os } from '@orpc/server'
import * as z from 'zod'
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
      inspectionUrl: z
        .string()
        .meta({
          description:
            'Required. URL to inspect. Must be under the property specified in "site_url".',
        })
        .exactOptional(),
      languageCode: z
        .string()
        .meta({
          description:
            'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
        })
        .exactOptional(),
      siteUrl: z
        .string()
        .meta({
          description:
            'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
        })
        .exactOptional(),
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
      requestScreenshot: z
        .boolean()
        .meta({ description: 'Whether or not screenshot is requested. Default is false.' })
        .exactOptional(),
      url: z.string().meta({ description: 'URL for inspection.' }).exactOptional(),
    }),
  )
  .output(RunMobileFriendlyTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
