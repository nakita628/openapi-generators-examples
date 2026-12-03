import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeClusterDbRevisions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClusterDbRevisions',
    description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ClusterIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DescribeClusterDbRevisions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClusterDbRevisions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClusterDbRevisions',
    description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeClusterDbRevisions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
