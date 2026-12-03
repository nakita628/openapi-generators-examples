import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListProgressUpdateStreamsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubListProgressUpdateStreamsRouter = t.router({
  postXAmzTargetAWSMigrationHubListProgressUpdateStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProgressUpdateStreamsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
