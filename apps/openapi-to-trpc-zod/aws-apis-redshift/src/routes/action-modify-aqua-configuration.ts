import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyAquaConfigurationRouter = t.router({
  getActionModifyAquaConfiguration: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        Action: z.literal('ModifyAquaConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAquaConfiguration: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyAquaConfiguration'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
