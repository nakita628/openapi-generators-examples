import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  deleteMaintenanceSubscribersType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceAnalyticsType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceSubscriptionsUnconfirmed: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
