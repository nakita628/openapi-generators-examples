import { os } from '@orpc/server'
import * as z from 'zod'
import { IsochroneResponseSchema, VehicleProfileIdSchema } from '../components'

export const getIsochrone = os
  .route({
    method: 'GET',
    path: '/isochrone',
    tags: ['Isochrone API'],
    summary: 'Isochrone Endpoint',
    description:
      "### Example\nYou can get an example response via:\n\n```\ncurl \"https://graphhopper.com/api/1/isochrone?point=51.131108,12.414551&key=[YOUR_KEY]\"\n```\n\nDon't forget to replace the placeholder with your own key.\n\n### Introduction\n![Isochrone screenshot](./img/isochrone-example.png)\n\nAn isochrone of a location is ''a line connecting points at which a vehicle arrives at the same time'', see Wikipedia.\nWith the same API you can also calculate isodistances, just use the parameter distance_limit instead of time_limit`.\n\n### Use Cases\nSome possible areas in which this API may be useful to you:\n\n- real estate analysis\n- realtors\n- vehicle scheduling\n- geomarketing\n- reach of electric vehicles\n- transport planning\n- logistics (distribution and retail network planning)\n\n### API Clients and Examples\nSee the [clients](#section/API-Clients) section in the main documentation, and [live examples](https://graphhopper.com/api/1/examples/#isochrone).\n",
    successDescription: 'Isochrone Result',
  })
  .input(
    z.object({
      point: z.string(),
      time_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(600)
        .exactOptional(),
      distance_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      vehicle: VehicleProfileIdSchema.exactOptional(),
      buckets: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      reverse_flow: z.stringbool().default(false).exactOptional(),
      weighting: z.enum(['fastest', 'shortest']).default('fastest').exactOptional(),
    }),
  )
  .output(IsochroneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
