import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1Nutrition = os
  .route({
    method: 'GET',
    path: '/v1/nutrition',
    summary: 'Get nutrition text for an input string containing food and beverage words.',
    description:
      'Returns a list of food item nutrition facts extracted from an input string containing food and beverage words. ',
  })
  .input(
    type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 1500 || ctx.mustBe('at most 1500 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
