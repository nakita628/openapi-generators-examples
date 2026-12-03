import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetReservedNodeExchangeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
    description:
      'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ActionType: z.enum(['restore-cluster', 'resize-cluster']),
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
