import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InspectUrlIndexResponseSchema, RunMobileFriendlyTestResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1UrlInspectionIndexInspect: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          inspectionUrl: v.pipe(
            v.string(),
            v.description(
              'Required. URL to inspect. Must be under the property specified in "site_url".',
            ),
          ),
          languageCode: v.pipe(
            v.string(),
            v.description(
              'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
            ),
          ),
          siteUrl: v.pipe(
            v.string(),
            v.description(
              'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
            ),
          ),
        }),
      ),
    )
    .output(InspectUrlIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlTestingToolsMobileFriendlyTestRun: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          requestScreenshot: v.pipe(
            v.boolean(),
            v.description('Whether or not screenshot is requested. Default is false.'),
          ),
          url: v.pipe(v.string(), v.description('URL for inspection.')),
        }),
      ),
    )
    .output(RunMobileFriendlyTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
