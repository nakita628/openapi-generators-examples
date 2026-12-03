import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListDistributionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListDistributionConfigurationsRouter = t.router({
  postListDistributionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description: 'You can filter on <code>name</code> to streamline results.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDistributionConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
