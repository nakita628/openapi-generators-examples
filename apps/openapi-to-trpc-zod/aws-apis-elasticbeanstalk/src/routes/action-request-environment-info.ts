import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRequestEnvironmentInfoRouter = t.router({
  getActionRequestEnvironmentInfo: t.procedure
    .input(
      z.object({
        EnvironmentId: z.string().exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        InfoType: z.enum(['tail', 'bundle']),
        Action: z.literal('RequestEnvironmentInfo'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRequestEnvironmentInfo: t.procedure
    .input(
      z.object({ Action: z.literal('RequestEnvironmentInfo'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
