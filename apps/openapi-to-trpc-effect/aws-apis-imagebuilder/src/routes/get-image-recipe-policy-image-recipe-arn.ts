import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetImageRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageRecipePolicyImageRecipeArnRouter = t.router({
  getGetImageRecipePolicyImageRecipeArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageRecipeArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetImageRecipePolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
