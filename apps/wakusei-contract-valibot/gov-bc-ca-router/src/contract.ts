import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getDirectionsOutputFormat: oc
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postDirectionsOutputFormat: oc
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getDistanceOutputFormat: oc
    .route({
      method: 'GET',
      path: '/distance.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Distance and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postDistanceOutputFormat: oc
    .route({
      method: 'POST',
      path: '/distance.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Distance and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getDistanceBetweenPairsOutputFormat: oc
    .route({
      method: 'GET',
      path: '/distance/betweenPairs.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      successDescription: 'A list of routes and their route distances/times.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
        maxPairs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postDistanceBetweenPairsOutputFormat: oc
    .route({
      method: 'POST',
      path: '/distance/betweenPairs.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      successDescription: 'A list of routes and their route distances/times.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
        maxPairs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getOptimalDirectionsOutputFormat: oc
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postOptimalDirectionsOutputFormat: oc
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getOptimalRouteOutputFormat: oc
    .route({
      method: 'GET',
      path: '/optimalRoute.{outputFormat}',
      tags: ['route'],
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time',
      successDescription:
        'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postOptimalRouteOutputFormat: oc
    .route({
      method: 'POST',
      path: '/optimalRoute.{outputFormat}',
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      successDescription:
        'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getRouteOutputFormat: oc
    .route({
      method: 'GET',
      path: '/route.{outputFormat}',
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postRouteOutputFormat: oc
    .route({
      method: 'POST',
      path: '/route.{outputFormat}',
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getTruckDirectionsOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/directions.{outputFormat}',
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points for a commercial vehicle',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points for a commercial vehicle',
      successDescription:
        'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postTruckDirectionsOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/directions.{outputFormat}',
      tags: ['directions'],
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      successDescription:
        'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getTruckDistanceOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/distance.{outputFormat}',
      tags: ['distance'],
      summary:
        'Get distance and travel time between two geographic points for a commercial vehicle',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Distance and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postTruckDistanceOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/distance.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between two geographic points',
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Distance and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getTruckDistanceBetweenPairsOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/distance/betweenPairs.{outputFormat}',
      tags: ['distance'],
      summary:
        'Get distance and travel time between each pair of geographic points for a commercial vehicle',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints for a commercial vehicle. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      successDescription: 'A list of routes and their route distances/times.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
        maxPairs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postTruckDistanceBetweenPairsOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/distance/betweenPairs.{outputFormat}',
      tags: ['distance'],
      summary: 'Get distance and travel time between each pair of geographic points',
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      successDescription: 'A list of routes and their route distances/times.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'html']), 'json'),
        fromPoints: v.string(),
        toPoints: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
        maxPairs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getTruckOptimalDirectionsOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/optimalDirections.{outputFormat}',
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time for a commercial vehicle.',
      successDescription:
        'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postTruckOptimalDirectionsOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/optimalDirections.{outputFormat}',
      tags: ['directions'],
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
      successDescription:
        'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getTruckOptimalRouteOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/optimalRoute.{outputFormat}',
      tags: ['route'],
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time for a commercial vehicle.',
      successDescription:
        'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postTruckOptimalRouteOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/optimalRoute.{outputFormat}',
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      successDescription:
        'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  getTruckRouteOutputFormat: oc
    .route({
      method: 'GET',
      path: '/truck/route.{outputFormat}',
      tags: ['route'],
      summary:
        'Get the path, distance and travel time between a series of geographic points for a commercial vehicle',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points for a commercial vehicle.',
      successDescription: 'Geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
  postTruckRouteOutputFormat: oc
    .route({
      method: 'POST',
      path: '/truck/route.{outputFormat}',
      tags: ['route'],
      summary: 'Get the path, distance and travel time between a series of geographic points',
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      successDescription: 'Geometry, distance, and time of the shortest or fastest route',
    })
    .input(
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'kml', 'html']), 'json'),
        points: v.string(),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        criteria: v.optional(v.optional(v.picklist(['shortest', 'fastest']), 'shortest')),
        distanceUnit: v.optional(v.optional(v.picklist(['km', 'mi']), 'km')),
        roundTrip: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        departure: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        correctSide: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        truckRouteMultiplier: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '9',
            ),
            v.metadata({ default: 9 }),
          ),
        ),
        partition: v.optional(v.optional(v.string(), '')),
        disable: v.optional(v.optional(v.string(), 'sc,tf,ev,td')),
        routeDescription: v.optional(v.optional(v.string(), 'Routing results')),
      }),
    ),
}
