import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PointOfPresenceSchema } from '../components'

const t = initTRPC.create()

export const popsRouter = t.router({
  getPops: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        facility: z.string().exactOptional(),
        metro_area_network: z.string().exactOptional(),
        capability_media_type: z.string().exactOptional(),
        capability_speed: z.int().exactOptional(),
        capability_speed__lt: z.int().exactOptional(),
        capability_speed__lte: z.int().exactOptional(),
        capability_speed__gt: z.int().exactOptional(),
        capability_speed__gte: z.int().exactOptional(),
      }),
    )
    .output(z.array(PointOfPresenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPopsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(PointOfPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
