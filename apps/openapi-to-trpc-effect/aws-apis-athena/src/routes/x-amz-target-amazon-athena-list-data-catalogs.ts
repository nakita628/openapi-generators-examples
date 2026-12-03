import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDataCatalogsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDataCatalogsRouter = t.router({
  postXAmzTargetAmazonAthenaListDataCatalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDataCatalogsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
