import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uniqueId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceSchema))
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attributes: Schema.optionalKey(Schema.Struct({})),
          category: Schema.optionalKey(Schema.String),
          contact: Schema.optionalKey(Schema.String),
          disabled: Schema.optionalKey(Schema.Boolean),
          geofenceIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lastUpdate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' }),
          ),
          model: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          positionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
          uniqueId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesIdAccumulators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hours: Schema.optionalKey(Schema.Number),
          totalDistance: Schema.optionalKey(Schema.Number.annotate({ description: 'in meters' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
