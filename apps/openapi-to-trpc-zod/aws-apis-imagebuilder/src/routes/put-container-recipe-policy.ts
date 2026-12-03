import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutContainerRecipePolicyRouter = t.router({
  putPutContainerRecipePolicy: t.procedure
    .input(
      z.object({
        containerRecipeArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          )
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
          }),
        policy: z
          .string()
          .min(1)
          .max(30000)
          .meta({ description: 'The policy to apply to the container recipe.' }),
      }),
    )
    .output(PutContainerRecipePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
