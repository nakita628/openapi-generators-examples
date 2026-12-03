import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListScheduledQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListScheduledQueriesRouter = t.router({
  postXAmzTargetTimestream20181101ListScheduledQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScheduledQueriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
