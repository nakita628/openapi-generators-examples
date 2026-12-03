import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetImageRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageRecipePolicyImageRecipeArnRouter = t.router({
  getGetImageRecipePolicyImageRecipeArn: t.procedure
    .input(
      z.object({
        imageRecipeArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
      }),
    )
    .output(GetImageRecipePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
