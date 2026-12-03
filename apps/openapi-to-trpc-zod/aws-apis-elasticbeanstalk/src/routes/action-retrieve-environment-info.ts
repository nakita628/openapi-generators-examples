import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRetrieveEnvironmentInfoRouter = t.router({
  getActionRetrieveEnvironmentInfo: t.procedure
    .input(
      z.object({
        EnvironmentId: z.string().exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        InfoType: z.enum(['tail', 'bundle']),
        Action: z.literal('RetrieveEnvironmentInfo'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRetrieveEnvironmentInfo: t.procedure
    .input(
      z.object({ Action: z.literal('RetrieveEnvironmentInfo'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
