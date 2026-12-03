import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetImageRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const GetImageRecipeImageRecipeArnRouter = t.router({
  getGetImageRecipeImageRecipeArn: t.procedure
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
    .output(Schema.toStandardSchemaV1(GetImageRecipeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
