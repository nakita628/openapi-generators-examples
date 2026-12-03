import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutImagePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutImagePolicyRouter = t.router({
  putPutImagePolicy: t.procedure
    .input(
      z.object({
        imageArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
          }),
        policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
      }),
    )
    .output(PutImagePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
