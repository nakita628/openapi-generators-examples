import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteMetricStream = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteMetricStream',
    description: 'Permanently deletes the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DeleteMetricStream'"),
      Version: type("'2010-08-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteMetricStream = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteMetricStream',
    description: 'Permanently deletes the metric stream that you specify.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteMetricStream'"), Version: type("'2010-08-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
