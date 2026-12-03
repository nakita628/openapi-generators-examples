import { os } from '@orpc/server'
import * as z from 'zod'
import { FindPlacesModelSchema, LanguageSchema } from '../components'

export const getNearestPlace = os
  .route({
    method: 'GET',
    path: '/nearest_place',
    tags: ['Location endpoints'],
    summary: 'Returns the nearest named location for a given GPS coordinates.',
    description:
      '## Search for nearest place by coordinates\n\nYou can use this endpoint to find the nearest place from given coordinates.\n\n*Note: If you specify coordinates of a secluded place (e.g. middle of the ocean), the nearest point can be very far from the coordinates.*\n',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      lat: z
        .string()
        .meta({ description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4' }),
      lon: z
        .string()
        .meta({ description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4' }),
      language: LanguageSchema.default('en')
        .meta({
          description:
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        })
        .exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        })
        .exactOptional(),
    }),
  )
  .output(FindPlacesModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
