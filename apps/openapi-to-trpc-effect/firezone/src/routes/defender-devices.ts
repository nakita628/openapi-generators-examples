import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const defenderDevicesRouter = t.router({
  getDefenderDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DefenderDeviceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderDevicesDefenderDevice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ defender_device: Schema.String })))
    .output(Schema.toStandardSchemaV1(DefenderDeviceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
