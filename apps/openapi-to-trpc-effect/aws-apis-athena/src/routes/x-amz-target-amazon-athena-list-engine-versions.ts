import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEngineVersionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListEngineVersionsRouter = t.router({
  postXAmzTargetAmazonAthenaListEngineVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEngineVersionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
