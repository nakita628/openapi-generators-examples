import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getV1Nutrition: oc
    .route({
      method: 'GET',
      path: '/v1/nutrition',
      summary: 'Get nutrition text for an input string containing food and beverage words.',
      description:
        'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
    })
    .input(v.object({ query: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1500)) })),
}
