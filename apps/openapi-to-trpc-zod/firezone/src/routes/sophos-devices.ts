import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sophosDevicesRouter = t.router({
  getSophosDevicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SophosDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSophosDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SophosDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
