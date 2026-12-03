import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyAquaConfigurationRouter = t.router({
  getActionModifyAquaConfiguration: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
        Action: v.literal('ModifyAquaConfiguration'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAquaConfiguration: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyAquaConfiguration'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
