import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsCount: t.procedure
    .output(
      z.object({
        totalMarketplaceEnabled: z.int().exactOptional(),
        totalPrivateEnabled: z.int().exactOptional(),
        maxMarketplaceApps: z.int().exactOptional(),
        maxPrivateApps: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBuildExternalAppRequest: t.procedure
    .output(z.object({ url: z.string().exactOptional(), success: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
