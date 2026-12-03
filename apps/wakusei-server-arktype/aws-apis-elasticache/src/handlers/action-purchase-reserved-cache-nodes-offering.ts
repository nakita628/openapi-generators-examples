import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const getActionPurchaseReservedCacheNodesOffering = os
  .route({
    method: 'GET',
    path: '/#Action=PurchaseReservedCacheNodesOffering',
    description:
      'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReservedCacheNodesOfferingId: type('string'),
      'ReservedCacheNodeId?': type('string'),
      'CacheNodeCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'PurchaseReservedCacheNodesOffering'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPurchaseReservedCacheNodesOffering = os
  .route({
    method: 'POST',
    path: '/#Action=PurchaseReservedCacheNodesOffering',
    description:
      'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'PurchaseReservedCacheNodesOffering'"), Version: type("'2015-02-02'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
