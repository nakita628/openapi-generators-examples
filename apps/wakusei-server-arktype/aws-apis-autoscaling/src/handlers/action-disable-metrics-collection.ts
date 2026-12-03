import { os } from '@orpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDisableMetricsCollection = os
  .route({
    method: 'GET',
    path: '/#Action=DisableMetricsCollection',
    description: 'Disables group metrics collection for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(
    type({
      AutoScalingGroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Metrics?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      Action: type("'DisableMetricsCollection'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableMetricsCollection = os
  .route({
    method: 'POST',
    path: '/#Action=DisableMetricsCollection',
    description: 'Disables group metrics collection for the specified Auto Scaling group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableMetricsCollection'"), Version: type("'2011-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
