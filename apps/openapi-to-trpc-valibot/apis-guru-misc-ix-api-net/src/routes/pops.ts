import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PointOfPresenceSchema } from '../components'

const t = initTRPC.create()

export const popsRouter = t.router({
  getPops: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          facility: v.string(),
          metro_area_network: v.string(),
          capability_media_type: v.string(),
          capability_speed: v.pipe(v.number(), v.integer()),
          capability_speed__lt: v.pipe(v.number(), v.integer()),
          capability_speed__lte: v.pipe(v.number(), v.integer()),
          capability_speed__gt: v.pipe(v.number(), v.integer()),
          capability_speed__gte: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(PointOfPresenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPopsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(PointOfPresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
