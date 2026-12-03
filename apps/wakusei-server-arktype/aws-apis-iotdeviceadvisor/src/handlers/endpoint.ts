import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetEndpointResponseSchema } from '../components'

export const getEndpoint = os
  .route({
    method: 'GET',
    path: '/endpoint',
    description: 'Gets information about an Device Advisor endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      'thingArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'certificateArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(GetEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
