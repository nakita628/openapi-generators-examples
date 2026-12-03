import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDatabasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListDatabasesRouter = t.router({
  postXAmzTargetTimestream20181101ListDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatabasesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
