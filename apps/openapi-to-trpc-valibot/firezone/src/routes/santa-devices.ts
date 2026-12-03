import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SantaDeviceListResponseSchema, SantaDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const santaDevicesRouter = t.router({
  getSantaDevices: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(SantaDeviceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaDevicesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SantaDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
