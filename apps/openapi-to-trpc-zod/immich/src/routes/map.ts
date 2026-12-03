import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MapMarkerResponseDtoSchema, MapReverseGeocodeResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const mapRouter = t.router({
  getMapMarkers: t.procedure
    .input(
      z.object({
        fileCreatedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        fileCreatedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        isArchived: z.boolean().exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        withPartners: z.boolean().exactOptional(),
        withSharedAlbums: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(MapMarkerResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapReverseGeocode: t.procedure
    .input(z.object({ lat: z.number(), lon: z.number() }))
    .output(z.array(MapReverseGeocodeResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
