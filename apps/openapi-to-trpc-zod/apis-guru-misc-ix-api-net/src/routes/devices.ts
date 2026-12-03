import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        name: z.string().exactOptional(),
        capability_media_type: z.string().exactOptional(),
        capability_speed: z.int().exactOptional(),
        capability_speed__lt: z.int().exactOptional(),
        capability_speed__lte: z.int().exactOptional(),
        capability_speed__gt: z.int().exactOptional(),
        capability_speed__gte: z.int().exactOptional(),
        facility: z.string().exactOptional(),
        pop: z.string().exactOptional(),
        metro_area_network: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
