import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CustomerNodeEndpointSchema } from '../components'

const t = initTRPC.create()

export const ActionStartMigrationRouter = t.router({
  getActionStartMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupId: Schema.String,
          CustomerNodeEndpointList: Schema.Array(CustomerNodeEndpointSchema),
          Action: Schema.Literal('StartMigration'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('StartMigration'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
