import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContainerRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteContainerRecipeContainerRecipeArnRouter = t.router({
  deleteDeleteContainerRecipeContainerRecipeArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          containerRecipeArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteContainerRecipeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
