import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DriverSchema } from '../components'

const t = initTRPC.create()

export const driversRouter = t.router({
  getDrivers: t.procedure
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
    .output(Schema.toStandardSchemaV1(Schema.Array(DriverSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivers: t.procedure
    .input(Schema.toStandardSchemaV1(DriverSchema))
    .output(Schema.toStandardSchemaV1(DriverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDriversId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attributes: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.String),
          uniqueId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DriverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDriversId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
