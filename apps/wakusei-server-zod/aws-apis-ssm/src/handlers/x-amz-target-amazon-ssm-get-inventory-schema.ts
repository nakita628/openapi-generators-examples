import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AggregatorSchemaOnlySchema,
  GetInventorySchemaResultSchema,
  InventoryItemTypeNameFilterSchema,
  IsSubTypeSchemaSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetInventorySchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
    description:
      'Return a list of inventory type names for the account, or return a list of attribute names for a specific Inventory item type.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TypeName: z
        .intersection(
          InventoryItemTypeNameFilterSchema,
          z.any().meta({ description: 'The type of inventory item to return.' }),
        )
        .exactOptional(),
      Aggregator: z
        .intersection(
          AggregatorSchemaOnlySchema,
          z
            .any()
            .meta({
              description:
                'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
            }),
        )
        .exactOptional(),
      SubType: z
        .intersection(
          IsSubTypeSchemaSchema,
          z
            .any()
            .meta({ description: 'Returns the sub-type schema for a specified inventory type.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetInventorySchemaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
