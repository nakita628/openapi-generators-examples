import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeChangeSetRouter = t.router({
  getActionDescribeChangeSet: t.procedure
    .input(
      z.object({
        ChangeSetName: z
          .string()
          .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .min(1)
          .max(1600),
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1)
          .exactOptional(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        Action: z.literal('DescribeChangeSet'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeChangeSet: t.procedure
    .input(z.object({ Action: z.literal('DescribeChangeSet'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
