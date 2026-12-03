import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          name: v.string(),
          capability_media_type: v.string(),
          capability_speed: v.pipe(v.number(), v.integer()),
          capability_speed__lt: v.pipe(v.number(), v.integer()),
          capability_speed__lte: v.pipe(v.number(), v.integer()),
          capability_speed__gt: v.pipe(v.number(), v.integer()),
          capability_speed__gte: v.pipe(v.number(), v.integer()),
          facility: v.string(),
          pop: v.string(),
          metro_area_network: v.string(),
        }),
      ),
    )
    .output(v.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
