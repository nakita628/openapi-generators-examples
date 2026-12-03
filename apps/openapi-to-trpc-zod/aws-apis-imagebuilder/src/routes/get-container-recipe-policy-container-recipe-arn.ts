import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetContainerRecipePolicyContainerRecipeArnRouter = t.router({
  getGetContainerRecipePolicyContainerRecipeArn: t.procedure
    .input(
      z.object({
        containerRecipeArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
      }),
    )
    .output(GetContainerRecipePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
