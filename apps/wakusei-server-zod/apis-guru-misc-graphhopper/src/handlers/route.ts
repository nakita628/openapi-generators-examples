import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InfoResponseSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  VehicleProfileIdSchema,
} from '../components'

export const getRoute = os
  .route({
    method: 'GET',
    path: '/route',
    tags: ['Routing API'],
    summary: 'GET Route Endpoint',
    description:
      'The GET request is the most simple one: just specify the parameter in the URL and you are done.\nCan be tried directly in every browser.\n',
    successDescription: 'Routing Result',
  })
  .input(
    z.object({
      point: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      point_hint: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      snap_prevention: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      vehicle: VehicleProfileIdSchema.exactOptional(),
      curbside: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['any', 'right', 'left'])),
        )
        .exactOptional(),
      turn_costs: z.stringbool().default(false).exactOptional(),
      locale: z.string().default('en').exactOptional(),
      elevation: z.stringbool().default(false).exactOptional(),
      details: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      optimize: z.string().default('false').exactOptional(),
      instructions: z.stringbool().default(true).exactOptional(),
      calc_points: z.stringbool().default(true).exactOptional(),
      debug: z.stringbool().default(false).exactOptional(),
      points_encoded: z.stringbool().default(true).exactOptional(),
      'ch.disable': z.stringbool().default(false).exactOptional(),
      weighting: z.string().default('fastest').exactOptional(),
      heading: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      heading_penalty: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(120)
        .exactOptional(),
      pass_through: z.stringbool().default(false).exactOptional(),
      block_area: z.string().exactOptional(),
      avoid: z.string().exactOptional(),
      algorithm: z.enum(['round_trip', 'alternative_route']).exactOptional(),
      'round_trip.distance': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10000)
        .exactOptional(),
      'round_trip.seed': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      'alternative_route.max_paths': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(2)
        .exactOptional(),
      'alternative_route.max_weight_factor': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1.4)
        .exactOptional(),
      'alternative_route.max_share_factor': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(0.6)
        .exactOptional(),
    }),
  )
  .output(RouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoute = os
  .route({
    method: 'POST',
    path: '/route',
    tags: ['Routing API'],
    summary: 'POST Route Endpoint',
    description:
      'Please see the [GET endpoint](#operation/getRoute) for a simpler method on how to get started.\nIf you are familiar with POST requests and JSON then do not hesitate to continue here.\n\nEspecially when you use many locations you should get familiar with this POST endpoint as the GET endpoint\nhas an URL length limitation. Additionally the request of this POST endpoint can be compressed and can slightly\nspeed up the request.\n\nTo do a request you send JSON data. Both request scenarios GET and POST are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `point_hints` and `snap_preventions`.\n\n**Please note that in opposite to the GET endpoint, points are specified in the order of `longitude, latitude`**.\n\nFor example `point=10,11&point=20,22` will be converted to the `points` array (plural):\n```json\n{ "points": [[11,10], [22,20]] }\n```\nNote again that also the order changes from `[latitude,longitude]` to `[longitude,latitude]`\nsimilar to [GeoJson](http://geojson.org/geojson-spec.html#examples).\n\nExample:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/route?key=[YOUR_KEY]" -d \'{"elevation":false,"points":[[-0.087891,51.534377],[-0.090637,51.467697]],"vehicle":"car"}\'\n```\n',
    successDescription: 'Routing Result',
  })
  .input(RouteRequestSchema)
  .output(RouteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRouteInfo = os
  .route({
    method: 'GET',
    path: '/route/info',
    tags: ['Routing API'],
    summary: 'Coverage information',
    description:
      'Use this to find out details about the supported vehicle profiles and features, or if you just need to ping the server.\n',
    successDescription: 'Coverage Information',
  })
  .output(InfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
