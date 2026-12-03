import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListPlatformApplicationsRouter = t.router({
  getActionListPlatformApplications: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformApplications'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformApplications: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListPlatformApplications'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
