import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeApplicationsRouter = t.router({
  getActionDescribeApplications: t.procedure
    .input(
      z.object({
        ApplicationNames: z.array(ApplicationNameSchema).exactOptional(),
        Action: z.literal('DescribeApplications'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeApplications: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeApplications'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
