import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStoredQueriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListStoredQueriesRouter = t.router({
  postXAmzTargetStarlingDoveServiceListStoredQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStoredQueriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
