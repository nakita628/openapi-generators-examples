import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          supportsSync: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Gets or sets a value indicating whether [supports synchronize].',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Gets or sets the user identifier.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceInfoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Device Id.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Device Id.' }),
          CustomName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
