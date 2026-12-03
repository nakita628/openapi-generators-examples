import { os } from '@orpc/server'
import * as z from 'zod'

export const getDirectionsOutputFormat = os
  .route({
    method: 'GET',
    path: '/directions.{outputFormat}',
    tags: ['directions'],
    summary:
      'Get the directions, path, distance and travel time between a series of geographic points',
    description:
      'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
    successDescription:
      'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
  })
  .input(
    z.object({
      outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
      points: z.string(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
      distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
      roundTrip: z.stringbool().default(false).exactOptional(),
      departure: z.iso.datetime({ offset: true }).exactOptional(),
      correctSide: z.stringbool().default(false).exactOptional(),
      disable: z.string().default('sc,tf,ev,td').exactOptional(),
      routeDescription: z.string().default('Routing results').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDirectionsOutputFormat = os
  .route({
    method: 'POST',
    path: '/directions.{outputFormat}',
    tags: ['directions'],
    summary:
      'Get the directions, path, distance and travel time between a series of geographic points',
    description:
      'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
    successDescription:
      'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
  })
  .input(
    z.object({
      outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
      points: z.string(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      criteria: z.enum(['shortest', 'fastest']).default('shortest').exactOptional(),
      distanceUnit: z.enum(['km', 'mi']).default('km').exactOptional(),
      roundTrip: z.stringbool().default(false).exactOptional(),
      departure: z.iso.datetime({ offset: true }).exactOptional(),
      correctSide: z.stringbool().default(false).exactOptional(),
      disable: z.string().default('sc,tf,ev,td').exactOptional(),
      routeDescription: z.string().default('Routing results').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
