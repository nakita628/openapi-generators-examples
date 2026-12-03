import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const iruDevicesRouter = t.router({
  getIruDevicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IruDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(IruDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
