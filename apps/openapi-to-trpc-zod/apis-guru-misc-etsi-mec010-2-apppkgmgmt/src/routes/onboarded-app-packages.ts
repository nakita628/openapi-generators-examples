import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const onboardedAppPackagesRouter = t.router({
  getOnboardedAppPackagesAppDIdAppd: t.procedure
    .input(
      z.object({
        appDId: z.string(),
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(z.object({ appDId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(z.object({ appDId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
