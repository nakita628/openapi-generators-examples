import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FacilitySchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        capability_media_type: z.string().exactOptional(),
        capability_speed: z.int().exactOptional(),
        capability_speed__lt: z.int().exactOptional(),
        capability_speed__lte: z.int().exactOptional(),
        capability_speed__gt: z.int().exactOptional(),
        capability_speed__gte: z.int().exactOptional(),
        organisation_name: z.string().exactOptional(),
        metro_area: z.string().exactOptional(),
        metro_area_network: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        address_locality: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
      }),
    )
    .output(z.array(FacilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(z.array(FacilitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
