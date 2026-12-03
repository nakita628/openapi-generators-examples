import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetImageRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageRecipePolicyImageRecipeArnRouter = t.router({
  getGetImageRecipePolicyImageRecipeArn: t.procedure
    .input(
      v.object({
        imageRecipeArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
      }),
    )
    .output(GetImageRecipePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
