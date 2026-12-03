import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      lat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Latitude of point.'),
      ),
      lng: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Longitude of point.'),
      ),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(PersonIncludeSchema),
            ),
            [],
          ),
          v.description('Additional information to include in the response.'),
        ),
      ),
      apikey: v.optional(v.string()),
    }),
  )
  .output(PersonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
