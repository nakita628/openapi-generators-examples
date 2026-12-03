import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeviceInfoDtoQueryResultSchema,
  DeviceInfoDtoSchema,
  DeviceOptionsDtoSchema,
} from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceInfoDtoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeviceInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeviceOptionsDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: DeviceOptionsDtoSchema.annotate({
            description: 'A dto representing custom options for a device.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
