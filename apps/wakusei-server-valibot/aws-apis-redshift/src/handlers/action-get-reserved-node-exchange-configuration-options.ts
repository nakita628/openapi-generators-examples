import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetReservedNodeExchangeConfigurationOptions = os
  .route({
    method: 'GET',
    path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
    description:
      'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ActionType: v.picklist(['restore-cluster', 'resize-cluster']),
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('GetReservedNodeExchangeConfigurationOptions'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('GetReservedNodeExchangeConfigurationOptions'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
