import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'TypeName?': type(InventoryItemTypeNameFilterSchema).and(
        type('unknown').describe('The type of inventory item to return.'),
      ),
      'Aggregator?': type(AggregatorSchemaOnlySchema).and(
        type('unknown').describe(
          'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
        ),
      ),
      'SubType?': type(IsSubTypeSchemaSchema).and(
        type('unknown').describe('Returns the sub-type schema for a specified inventory type.'),
      ),
    }),
  )
  .output(GetInventorySchemaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
