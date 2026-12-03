import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const siteRouter = t.router({
  getSiteBasicInfoJson: t.procedure
    .output(
      z.strictObject({
        logo_url: z.string(),
        logo_small_url: z.string(),
        apple_touch_icon_url: z.string(),
        favicon_url: z.string(),
        title: z.string(),
        description: z.string(),
        header_primary_color: z.string(),
        header_background_color: z.string(),
        login_required: z.boolean(),
        locale: z.string(),
        include_in_discourse_discover: z.boolean(),
        mobile_logo_url: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
