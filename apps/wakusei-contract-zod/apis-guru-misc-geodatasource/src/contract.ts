import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getCity: oc
    .route({
      method: 'GET',
      path: '/city',
      description: 'Get City name by using latitude and longitude',
      successDescription: 'Get response from longitude latitude lookup',
    })
    .input(
      z.object({
        key: z.string(),
        lng: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        lat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    ),
}
