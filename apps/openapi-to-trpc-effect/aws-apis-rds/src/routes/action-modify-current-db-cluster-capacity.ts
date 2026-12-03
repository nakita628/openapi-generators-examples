import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyCurrentDBClusterCapacityRouter = t.router({
  getActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBClusterIdentifier: Schema.String,
          Capacity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          SecondsBeforeTimeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          TimeoutAction: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyCurrentDBClusterCapacity'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCurrentDBClusterCapacity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyCurrentDBClusterCapacity'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
