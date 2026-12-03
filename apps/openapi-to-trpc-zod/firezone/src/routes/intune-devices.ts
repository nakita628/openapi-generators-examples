import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const intuneDevicesRouter = t.router({
  getIntuneDevicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IntuneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntuneDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(IntuneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
