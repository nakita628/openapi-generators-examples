import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCity = os
  .route({
    method: 'GET',
    path: '/city',
    description: 'Get City name by using latitude and longitude',
    successDescription: 'Get response from longitude latitude lookup',
  })
  .input(
    v.object({
      key: v.string(),
      lng: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      lat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
