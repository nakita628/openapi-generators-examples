import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListComponentBuildVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListComponentBuildVersionsRouter = t.router({
  postListComponentBuildVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          componentVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
            ),
          ).annotate({
            description:
              'The component version Amazon Resource Name (ARN) whose versions you want to list.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListComponentBuildVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
