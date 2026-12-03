import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListAvailableSolutionStacksRouter = t.router({
  getActionListAvailableSolutionStacks: t.procedure
    .input(
      z.object({
        Action: z.literal('ListAvailableSolutionStacks'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAvailableSolutionStacks: t.procedure
    .input(
      z.object({
        Action: z.literal('ListAvailableSolutionStacks'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
