import { os } from '@orpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen19Schema } from '../components'

export const getActionDescribeAutoScalingInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'InstanceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XmlStringMaxLen19Schema).array(),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      Action: type("'DescribeAutoScalingInstances'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAutoScalingInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeAutoScalingInstances'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
