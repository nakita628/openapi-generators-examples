import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FacilitySchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          capability_media_type: v.string(),
          capability_speed: v.pipe(v.number(), v.integer()),
          capability_speed__lt: v.pipe(v.number(), v.integer()),
          capability_speed__lte: v.pipe(v.number(), v.integer()),
          capability_speed__gt: v.pipe(v.number(), v.integer()),
          capability_speed__gte: v.pipe(v.number(), v.integer()),
          organisation_name: v.string(),
          metro_area: v.string(),
          metro_area_network: v.string(),
          address_country: v.string(),
          address_locality: v.string(),
          postal_code: v.string(),
        }),
      ),
    )
    .output(v.array(FacilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(v.array(FacilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
