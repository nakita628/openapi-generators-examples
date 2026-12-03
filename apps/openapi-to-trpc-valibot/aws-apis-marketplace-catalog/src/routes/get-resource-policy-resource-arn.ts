import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetResourcePolicyResourceArnRouter = t.router({
  getGetResourcePolicyResourceArn: t.procedure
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
    .output(GetResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
