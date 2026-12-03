import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          name: Schema.optionalKey(Schema.String),
          capability_media_type: Schema.optionalKey(Schema.String),
          capability_speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          facility: Schema.optionalKey(Schema.String),
          pop: Schema.optionalKey(Schema.String),
          metro_area_network: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeviceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
