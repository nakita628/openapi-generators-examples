import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1Nutrition: oc
    .route({
      method: 'GET',
      path: '/v1/nutrition',
      summary: 'Get nutrition text for an input string containing food and beverage words.',
      description:
        'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
    })
    .input(z.object({ query: z.string().min(0).max(1500) })),
}
