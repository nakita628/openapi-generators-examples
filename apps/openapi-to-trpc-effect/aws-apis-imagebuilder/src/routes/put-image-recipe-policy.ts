import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutImageRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutImageRecipePolicyRouter = t.router({
  putPutImageRecipePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageRecipeArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
          }),
          policy: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 30000, {
              expected: 'a string of at most 30000 characters',
            }),
          ).annotate({ description: 'The policy to apply.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutImageRecipePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
