import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const onboardedAppPackagesRouter = t.router({
  getOnboardedAppPackagesAppDIdAppd: t.procedure
    .input(
      v.object({
        appDId: v.string(),
        filter: v.optional(v.string()),
        all_fields: v.optional(v.string()),
        fields: v.optional(v.string()),
        exclude_fields: v.optional(v.string()),
        exclude_default: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(v.object({ appDId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOnboardedAppPackagesAppDIdPackageContent: t.procedure
    .input(v.object({ appDId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
