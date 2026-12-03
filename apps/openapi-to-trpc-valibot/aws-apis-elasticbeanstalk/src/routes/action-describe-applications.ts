import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationsRouter = t.router({
  getActionDescribeApplications: t.procedure
    .input(
      v.object({
        ApplicationNames: v.optional(v.array(ApplicationNameSchema)),
        Action: v.literal('DescribeApplications'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplications: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeApplications'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
