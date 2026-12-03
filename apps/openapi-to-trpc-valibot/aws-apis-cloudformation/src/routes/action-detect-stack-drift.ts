import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetectStackDriftRouter = t.router({
  getActionDetectStackDrift: t.procedure
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        LogicalResourceIds: v.optional(
          v.pipe(v.array(LogicalResourceIdSchema), v.minLength(1), v.maxLength(200)),
        ),
        Action: v.literal('DetectStackDrift'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetectStackDrift: t.procedure
    .input(v.object({ Action: v.literal('DetectStackDrift'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
