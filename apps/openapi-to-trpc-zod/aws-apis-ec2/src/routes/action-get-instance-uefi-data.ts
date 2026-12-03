import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetInstanceUefiDataRouter = t.router({
  getActionGetInstanceUefiData: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetInstanceUefiData'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetInstanceUefiData: t.procedure
    .input(z.object({ Action: z.literal('GetInstanceUefiData'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
