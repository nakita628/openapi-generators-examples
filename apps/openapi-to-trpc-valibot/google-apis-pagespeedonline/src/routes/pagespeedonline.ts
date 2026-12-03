import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

const t = initTRPC.create()

export const pagespeedonlineRouter = t.router({
  getPagespeedonlineV5RunPagespeed: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        url: v.string(),
        captchaToken: v.optional(v.string()),
        category: v.optional(
          v.array(
            v.picklist([
              'CATEGORY_UNSPECIFIED',
              'ACCESSIBILITY',
              'BEST_PRACTICES',
              'PERFORMANCE',
              'PWA',
              'SEO',
            ]),
          ),
        ),
        locale: v.optional(v.string()),
        strategy: v.optional(v.picklist(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE'])),
        utm_campaign: v.optional(v.string()),
        utm_source: v.optional(v.string()),
      }),
    )
    .output(PagespeedApiPagespeedResponseV5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
