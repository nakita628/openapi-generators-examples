import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetectStackDriftRouter = t.router({
  getActionDetectStackDrift: t.procedure
    .input(
      z.object({
        StackName: z
          .string()
          .regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .min(1),
        LogicalResourceIds: z.array(LogicalResourceIdSchema).min(1).max(200).exactOptional(),
        Action: z.literal('DetectStackDrift'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetectStackDrift: t.procedure
    .input(z.object({ Action: z.literal('DetectStackDrift'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
