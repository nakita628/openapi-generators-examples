import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetPasswordDataRouter = t.router({
  getActionGetPasswordData: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('GetPasswordData'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPasswordData: t.procedure
    .input(z.object({ Action: z.literal('GetPasswordData'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
