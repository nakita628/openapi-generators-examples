import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteResourcePolicyResourceArnRouter = t.router({
  deleteDeleteResourcePolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
