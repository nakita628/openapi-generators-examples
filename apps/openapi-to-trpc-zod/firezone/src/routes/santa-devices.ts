import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SantaDeviceListResponseSchema, SantaDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const santaDevicesRouter = t.router({
  getSantaDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SantaDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaDevicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SantaDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
