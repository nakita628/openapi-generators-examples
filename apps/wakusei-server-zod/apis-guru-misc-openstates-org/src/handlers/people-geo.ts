import { os } from '@orpc/server'
import * as z from 'zod'
import { PersonIncludeSchema, PersonListSchema } from '../components'

export const getPeopleGeo = os
  .route({
    method: 'GET',
    path: '/people.geo',
    tags: ['people'],
    summary: 'People Geo',
    description:
      'Get list of people currently representing a given location.\n\n**Note:** Currently limited to state legislators and US Congress.  Governors & mayors are not included.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Latitude of point.' }),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Longitude of point.' }),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PersonIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional information to include in the response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(PersonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
