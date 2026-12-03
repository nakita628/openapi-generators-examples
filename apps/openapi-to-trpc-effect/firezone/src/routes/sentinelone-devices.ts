import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SentinelOneDeviceListResponseSchema, SentinelOneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sentineloneDevicesRouter = t.router({
  getSentineloneDevices: t.procedure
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
    .output(Schema.toStandardSchemaV1(SentinelOneDeviceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentineloneDevicesSentineloneAgent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sentinelone_agent: Schema.String })))
    .output(Schema.toStandardSchemaV1(SentinelOneDeviceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
