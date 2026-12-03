import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MaintenanceSchema } from '../components'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          refresh: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MaintenanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenance: t.procedure
    .input(Schema.toStandardSchemaV1(MaintenanceSchema))
    .output(Schema.toStandardSchemaV1(MaintenanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attributes: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.String),
          period: Schema.optionalKey(Schema.Number),
          start: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MaintenanceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
