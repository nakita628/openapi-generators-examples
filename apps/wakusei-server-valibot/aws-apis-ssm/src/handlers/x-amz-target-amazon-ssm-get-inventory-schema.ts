import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TypeName: v.optional(
        v.intersect([
          InventoryItemTypeNameFilterSchema,
          v.pipe(v.any(), v.description('The type of inventory item to return.')),
        ]),
      ),
      Aggregator: v.optional(
        v.intersect([
          AggregatorSchemaOnlySchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
            ),
          ),
        ]),
      ),
      SubType: v.optional(
        v.intersect([
          IsSubTypeSchemaSchema,
          v.pipe(
            v.any(),
            v.description('Returns the sub-type schema for a specified inventory type.'),
          ),
        ]),
      ),
    }),
  )
  .output(GetInventorySchemaResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
