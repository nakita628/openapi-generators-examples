import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InspectUrlIndexResponseSchema, RunMobileFriendlyTestResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1UrlInspectionIndexInspect: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlTestingToolsMobileFriendlyTestRun: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
