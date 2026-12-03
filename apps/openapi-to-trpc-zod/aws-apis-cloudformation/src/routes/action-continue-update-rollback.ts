import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceToSkipSchema } from '../components'

const t = initTRPC.create()

export const ActionContinueUpdateRollbackRouter = t.router({
  getActionContinueUpdateRollback: t.procedure
    .input(
      z.object({
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1),
        RoleARN: z.string().min(20).max(2048).exactOptional(),
        ResourcesToSkip: z.array(ResourceToSkipSchema).exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('ContinueUpdateRollback'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionContinueUpdateRollback: t.procedure
    .input(
      z.object({ Action: z.literal('ContinueUpdateRollback'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
