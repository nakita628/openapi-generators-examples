import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetReservedNodeExchangeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
    description:
      'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
    successDescription: 'Success',
  })
  .input(
    type({
      ActionType: type("'restore-cluster' | 'resize-cluster'"),
      'ClusterIdentifier?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'SnapshotIdentifier?': type('string').narrow(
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
      Action: type("'GetReservedNodeExchangeConfigurationOptions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetReservedNodeExchangeConfigurationOptions = os
  .route({
    method: 'POST',
    path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
    description:
      'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'GetReservedNodeExchangeConfigurationOptions'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
