import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListGroundStationsResponseSchema } from '../components'

export const getGroundstation = os
  .route({
    method: 'GET',
    path: '/groundstation',
    description: 'Returns a list of ground stations. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
          v.minCodePoints(3),
          v.maxCodePoints(1000),
        ),
      ),
      satelliteId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
    }),
  )
  .output(ListGroundStationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
