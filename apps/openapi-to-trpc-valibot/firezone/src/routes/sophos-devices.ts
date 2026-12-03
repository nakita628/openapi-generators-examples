import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const sophosDevicesRouter = t.router({
  getSophosDevicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SophosDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSophosDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(SophosDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
