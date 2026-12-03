import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const defenderDevicesRouter = t.router({
  getDefenderDevices: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(DefenderDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderDevicesDefenderDevice: t.procedure
    .input(z.object({ defender_device: z.string() }))
    .output(DefenderDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
