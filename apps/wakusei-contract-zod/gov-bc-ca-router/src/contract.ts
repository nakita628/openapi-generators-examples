import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'html']).default('json'),
        fromPoints: z.string(),
        toPoints: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        departure: z.iso.datetime({ offset: true }).exactOptional(),
        correctSide: z.stringbool().default(false).exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
        maxPairs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'kml', 'html']).default('json'),
        points: z.string(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        truckRouteMultiplier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(9)
          .exactOptional(),
        partition: z.string().default('').exactOptional(),
        disable: z.string().default('sc,tf,ev,td').exactOptional(),
        routeDescription: z.string().default('Routing results').exactOptional(),
      }),
    ),
}
