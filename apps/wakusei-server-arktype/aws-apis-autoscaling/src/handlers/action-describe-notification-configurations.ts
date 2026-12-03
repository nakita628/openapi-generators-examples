import { os } from '@orpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeNotificationConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNotificationConfigurations',
    description:
      'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'AutoScalingGroupNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen255Schema).array(),
      ),
      'NextToken?': type('string'),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DescribeNotificationConfigurations'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNotificationConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNotificationConfigurations',
    description:
      'Gets information about the Amazon SNS notifications that are configured for one or more Auto Scaling groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeNotificationConfigurations'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
