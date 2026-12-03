import { os } from '@orpc/server'
import * as z from 'zod'
import { MapMarkerResponseDtoSchema, MapReverseGeocodeResponseDtoSchema } from '../components'

export const getMapMarkers = os
  .route({
    method: 'GET',
    path: '/map/markers',
    tags: ['Map'],
    summary: 'Retrieve map markers',
    description:
      'Retrieve a list of latitude and longitude coordinates for every asset with location data.',
  })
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
      isArchived: z.stringbool().exactOptional(),
      isFavorite: z.stringbool().exactOptional(),
      withPartners: z.stringbool().exactOptional(),
      withSharedAlbums: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(MapMarkerResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMapReverseGeocode = os
  .route({
    method: 'GET',
    path: '/map/reverse-geocode',
    tags: ['Map'],
    summary: 'Reverse geocode coordinates',
    description:
      'Retrieve location information (e.g., city, country) for given latitude and longitude coordinates.',
  })
  .input(
    z.object({
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      lon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.array(MapReverseGeocodeResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
