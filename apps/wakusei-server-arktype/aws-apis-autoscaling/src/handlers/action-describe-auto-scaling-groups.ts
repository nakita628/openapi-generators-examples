import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, XmlStringMaxLen255Schema } from '../components'

export const getActionDescribeAutoScalingGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingGroups',
    description:
      '<p>Gets information about the Auto Scaling groups in the account and Region.</p> <p>If you specify Auto Scaling group names, the output includes information for only the specified Auto Scaling groups. If you specify filters, the output includes information for only those Auto Scaling groups that meet the filter criteria. If you do not specify group names or filters, the output includes information for all Auto Scaling groups. </p> <p>This operation also returns information about instances in Auto Scaling groups. To retrieve information about the instances in a warm pool, you must call the <a>DescribeWarmPool</a> API. </p>',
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
      'Filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FilterSchema).array(),
      ),
      Action: type("'DescribeAutoScalingGroups'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAutoScalingGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAutoScalingGroups',
    description:
      '<p>Gets information about the Auto Scaling groups in the account and Region.</p> <p>If you specify Auto Scaling group names, the output includes information for only the specified Auto Scaling groups. If you specify filters, the output includes information for only those Auto Scaling groups that meet the filter criteria. If you do not specify group names or filters, the output includes information for all Auto Scaling groups. </p> <p>This operation also returns information about instances in Auto Scaling groups. To retrieve information about the instances in a warm pool, you must call the <a>DescribeWarmPool</a> API. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeAutoScalingGroups'"),
      Version: type("'2011-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
