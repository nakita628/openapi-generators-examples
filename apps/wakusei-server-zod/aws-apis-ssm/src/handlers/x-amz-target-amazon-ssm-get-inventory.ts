import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetInventoryResultSchema,
  InventoryAggregatorListSchema,
  InventoryFilterListSchema,
  ResultAttributeListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetInventory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetInventory',
    description:
      'Query inventory information. This includes managed node status, such as <code>Stopped</code> or <code>Terminated</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          InventoryFilterListSchema,
          z
            .any()
            .meta({
              description:
                'One or more filters. Use a filter to return a more specific list of results.',
            }),
        )
        .exactOptional(),
      Aggregators: z
        .intersection(
          InventoryAggregatorListSchema,
          z
            .any()
            .meta({
              description:
                'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
            }),
        )
        .exactOptional(),
      ResultAttributes: z
        .intersection(
          ResultAttributeListSchema,
          z.any().meta({ description: 'The list of inventory item types to return.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetInventoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
