import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOptimalDirectionsOutputFormat = os
  .route({
    method: 'GET',
    path: '/optimalDirections.{outputFormat}',
    tags: ['directions'],
    summary:
      'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
    description:
      'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time',
    successDescription:
      'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
  })
  .input(
    type({
      outputFormat: type("'json' | 'kml' | 'html'"),
      points: type('string'),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'criteria?': type("'shortest' | 'fastest'"),
      'distanceUnit?': type("'km' | 'mi'"),
      'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'departure?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'disable?': type('string'),
      'routeDescription?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOptimalDirectionsOutputFormat = os
  .route({
    method: 'POST',
    path: '/optimalDirections.{outputFormat}',
    tags: ['directions'],
    summary:
      'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
    description:
      'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
    successDescription:
      'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
  })
  .input(
    type({
      outputFormat: type("'json' | 'kml' | 'html'"),
      points: type('string'),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'criteria?': type("'shortest' | 'fastest'"),
      'distanceUnit?': type("'km' | 'mi'"),
      'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'departure?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'disable?': type('string'),
      'routeDescription?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
