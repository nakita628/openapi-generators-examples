import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetResourcePolicyResourceArnRouter = t.router({
  getGetResourcePolicyResourceArn: t.procedure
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
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
