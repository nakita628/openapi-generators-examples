import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeChangeSetRouter = t.router({
  getActionDescribeChangeSet: t.procedure
    .input(
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeChangeSet: t.procedure
    .input(v.object({ Action: v.literal('DescribeChangeSet'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
