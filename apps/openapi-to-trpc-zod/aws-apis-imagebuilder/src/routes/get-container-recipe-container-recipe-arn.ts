import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetContainerRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const GetContainerRecipeContainerRecipeArnRouter = t.router({
  getGetContainerRecipeContainerRecipeArn: t.procedure
    .input(
      z.object({
        containerRecipeArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
      }),
    )
    .output(GetContainerRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
