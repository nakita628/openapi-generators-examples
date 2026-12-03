import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListStackResourcesRouter = t.router({
  getActionListStackResources: t.procedure
    .input(
      v.object({
        StackName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackResources: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
