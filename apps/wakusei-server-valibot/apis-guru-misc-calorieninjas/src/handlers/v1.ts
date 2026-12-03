import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1Nutrition = os
  .route({
    method: 'GET',
    path: '/v1/nutrition',
    summary: 'Get nutrition text for an input string containing food and beverage words.',
    description:
      'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
  })
  .input(v.object({ query: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1500)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
