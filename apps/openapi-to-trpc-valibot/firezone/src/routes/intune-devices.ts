import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const intuneDevicesRouter = t.router({
  getIntuneDevicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IntuneDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntuneDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(IntuneDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
