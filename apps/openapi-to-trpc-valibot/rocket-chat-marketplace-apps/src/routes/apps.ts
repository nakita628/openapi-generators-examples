import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsCount: t.procedure
    .output(
      v.partial(
        v.object({
          totalMarketplaceEnabled: v.pipe(v.number(), v.integer()),
          totalPrivateEnabled: v.pipe(v.number(), v.integer()),
          maxMarketplaceApps: v.pipe(v.number(), v.integer()),
          maxPrivateApps: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBuildExternalAppRequest: t.procedure
    .output(v.partial(v.object({ url: v.string(), success: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
