import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SentinelOneDeviceListResponseSchema, SentinelOneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sentineloneDevicesRouter = t.router({
  getSentineloneDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SentinelOneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentineloneDevicesSentineloneAgent: t.procedure
    .input(z.object({ sentinelone_agent: z.string() }))
    .output(SentinelOneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
