import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        outputFormat: type("'json' | 'html'"),
        fromPoints: type('string'),
        toPoints: type('string'),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'criteria?': type("'shortest' | 'fastest'"),
        'distanceUnit?': type("'km' | 'mi'"),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'disable?': type('string'),
        'routeDescription?': type('string'),
        'maxPairs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        outputFormat: type("'json' | 'html'"),
        fromPoints: type('string'),
        toPoints: type('string'),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'criteria?': type("'shortest' | 'fastest'"),
        'distanceUnit?': type("'km' | 'mi'"),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'disable?': type('string'),
        'routeDescription?': type('string'),
        'maxPairs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        outputFormat: type("'json' | 'html'"),
        fromPoints: type('string'),
        toPoints: type('string'),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'criteria?': type("'shortest' | 'fastest'"),
        'distanceUnit?': type("'km' | 'mi'"),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'disable?': type('string'),
        'routeDescription?': type('string'),
        'maxPairs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        outputFormat: type("'json' | 'html'"),
        fromPoints: type('string'),
        toPoints: type('string'),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'criteria?': type("'shortest' | 'fastest'"),
        'distanceUnit?': type("'km' | 'mi'"),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'disable?': type('string'),
        'routeDescription?': type('string'),
        'maxPairs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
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
        'roundTrip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'departure?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'correctSide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truckRouteMultiplier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'partition?': type('string'),
        'disable?': type('string'),
        'routeDescription?': type('string'),
      }),
    ),
}
