import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutComponentPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutComponentPolicyRouter = t.router({
  putPutComponentPolicy: t.procedure
    .input(
      v.object({
        componentArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply.'),
        ),
      }),
    )
    .output(PutComponentPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
