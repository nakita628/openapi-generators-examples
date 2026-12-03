import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetMetricStream = os
  .route({
    method: 'GET',
    path: '/#Action=GetMetricStream',
    description: 'Returns information about the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'GetMetricStream'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetMetricStream = os
  .route({
    method: 'POST',
    path: '/#Action=GetMetricStream',
    description: 'Returns information about the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetMetricStream'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
