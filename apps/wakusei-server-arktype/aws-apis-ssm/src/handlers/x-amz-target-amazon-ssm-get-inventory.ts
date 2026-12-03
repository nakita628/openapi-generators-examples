import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(InventoryFilterListSchema).and(
        type('unknown').describe(
          'One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
      'Aggregators?': type(InventoryAggregatorListSchema).and(
        type('unknown').describe(
          'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
        ),
      ),
      'ResultAttributes?': type(ResultAttributeListSchema).and(
        type('unknown').describe('The list of inventory item types to return.'),
      ),
    }),
  )
  .output(GetInventoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
