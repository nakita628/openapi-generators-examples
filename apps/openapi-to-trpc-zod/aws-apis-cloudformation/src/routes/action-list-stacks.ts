import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StackStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStacksRouter = t.router({
  getActionListStacks: t.procedure
    .input(
      z.object({
        NextToken: z.string().min(1).max(1024).exactOptional(),
        StackStatusFilter: z.array(StackStatusSchema).exactOptional(),
        Action: z.literal('ListStacks'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStacks: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStacks'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
