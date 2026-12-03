import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutComponentPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutComponentPolicyRouter = t.router({
  putPutComponentPolicy: t.procedure
    .input(
      z.object({
        componentArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
          }),
        policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
      }),
    )
    .output(PutComponentPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
