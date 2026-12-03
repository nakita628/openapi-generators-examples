import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDatasetGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastListDatasetGroupsRouter = t.router({
  postXAmzTargetAmazonForecastListDatasetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
