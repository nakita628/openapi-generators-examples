import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyResourceArnRouter = t.router({
  deleteDeleteResourcePolicyResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
