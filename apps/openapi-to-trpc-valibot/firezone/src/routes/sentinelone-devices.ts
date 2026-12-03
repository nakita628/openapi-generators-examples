import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SentinelOneDeviceListResponseSchema, SentinelOneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sentineloneDevicesRouter = t.router({
  getSentineloneDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(SentinelOneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentineloneDevicesSentineloneAgent: t.procedure
    .input(v.object({ sentinelone_agent: v.string() }))
    .output(SentinelOneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
