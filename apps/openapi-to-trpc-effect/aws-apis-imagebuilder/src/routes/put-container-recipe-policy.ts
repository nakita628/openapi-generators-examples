import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutContainerRecipePolicyRouter = t.router({
  putPutContainerRecipePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          containerRecipeArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
          }),
          policy: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 30000, {
              expected: 'a string of at most 30000 characters',
            }),
          ).annotate({ description: 'The policy to apply to the container recipe.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutContainerRecipePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
