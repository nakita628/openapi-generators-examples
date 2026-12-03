import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

const t = initTRPC.create()

export const pagespeedonlineRouter = t.router({
  getPagespeedonlineV5RunPagespeed: t.procedure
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
        url: z.string(),
        captchaToken: z.string().exactOptional(),
        category: z
          .array(
            z.enum([
              'CATEGORY_UNSPECIFIED',
              'ACCESSIBILITY',
              'BEST_PRACTICES',
              'PERFORMANCE',
              'PWA',
              'SEO',
            ]),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        strategy: z.enum(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE']).exactOptional(),
        utm_campaign: z.string().exactOptional(),
        utm_source: z.string().exactOptional(),
      }),
    )
    .output(PagespeedApiPagespeedResponseV5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
