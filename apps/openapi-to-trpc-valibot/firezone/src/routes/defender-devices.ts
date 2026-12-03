import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const defenderDevicesRouter = t.router({
  getDefenderDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(DefenderDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderDevicesDefenderDevice: t.procedure
    .input(v.object({ defender_device: v.string() }))
    .output(DefenderDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
