import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutContainerRecipePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const PutContainerRecipePolicyRouter = t.router({
  putPutContainerRecipePolicy: t.procedure
    .input(
      v.object({
        containerRecipeArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
          ),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
          v.description('The policy to apply to the container recipe.'),
        ),
      }),
    )
    .output(PutContainerRecipePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
