import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StackStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStacksRouter = t.router({
  getActionListStacks: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackStatusFilter: v.optional(v.array(StackStatusSchema)),
        Action: v.literal('ListStacks'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStacks: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStacks'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
