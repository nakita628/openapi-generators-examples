import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetInventoryResultSchema,
  InventoryAggregatorListSchema,
  InventoryFilterListSchema,
  ResultAttributeListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetInventoryRouter = t.router({
  postXAmzTargetAmazonSSMGetInventory: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            InventoryFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more filters. Use a filter to return a more specific list of results.',
              ),
            ),
          ]),
          Aggregators: v.intersect([
            InventoryAggregatorListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns counts of inventory types based on one or more expressions. For example, if you aggregate by using an expression that uses the <code>AWS:InstanceInformation.PlatformType</code> type, you can see a count of how many Windows and Linux managed nodes exist in your inventoried fleet.',
              ),
            ),
          ]),
          ResultAttributes: v.intersect([
            ResultAttributeListSchema,
            v.pipe(v.any(), v.description('The list of inventory item types to return.')),
          ]),
        }),
      ),
    )
    .output(GetInventoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
