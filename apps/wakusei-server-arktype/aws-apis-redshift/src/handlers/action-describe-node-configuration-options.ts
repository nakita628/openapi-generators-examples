import { os } from '@orpc/server'
import { type } from 'arktype'
import { NodeConfigurationOptionsFilterSchema } from '../components'

export const getActionDescribeNodeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNodeConfigurationOptions',
    description:
      'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
    successDescription: 'Success',
  })
  .input(
    type({
      ActionType: type("'restore-cluster' | 'recommend-node-config' | 'resize-cluster'"),
      'ClusterIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'SnapshotIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'SnapshotArn?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'OwnerAccount?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NodeConfigurationOptionsFilterSchema).and('unknown')).array(),
      ),
      'Marker?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'DescribeNodeConfigurationOptions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNodeConfigurationOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNodeConfigurationOptions',
    description:
      'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeNodeConfigurationOptions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
