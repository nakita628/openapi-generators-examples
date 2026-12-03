import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const iruDevicesRouter = t.router({
  getIruDevicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IruDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(IruDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
