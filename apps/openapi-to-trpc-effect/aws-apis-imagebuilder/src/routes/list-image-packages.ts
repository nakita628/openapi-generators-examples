import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListImagePackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImagePackagesRouter = t.router({
  postListImagePackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          imageBuildVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ).annotate({
            description:
              'Filter results for the ListImagePackages request by the Image Build Version ARN',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImagePackagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
