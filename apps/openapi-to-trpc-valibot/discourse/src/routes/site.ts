import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const siteRouter = t.router({
  getSiteBasicInfoJson: t.procedure
    .output(
      v.strictObject({
        logo_url: v.string(),
        logo_small_url: v.string(),
        apple_touch_icon_url: v.string(),
        favicon_url: v.string(),
        title: v.string(),
        description: v.string(),
        header_primary_color: v.string(),
        header_background_color: v.string(),
        login_required: v.boolean(),
        locale: v.string(),
        include_in_discourse_discover: v.boolean(),
        mobile_logo_url: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
