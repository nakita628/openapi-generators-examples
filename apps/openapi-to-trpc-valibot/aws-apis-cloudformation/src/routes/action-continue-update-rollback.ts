import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceToSkipSchema } from '../components'

const t = initTRPC.create()

export const ActionContinueUpdateRollbackRouter = t.router({
  getActionContinueUpdateRollback: t.procedure
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ResourcesToSkip: v.optional(v.array(ResourceToSkipSchema)),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('ContinueUpdateRollback'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionContinueUpdateRollback: t.procedure
    .input(
      v.object({ Action: v.literal('ContinueUpdateRollback'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
