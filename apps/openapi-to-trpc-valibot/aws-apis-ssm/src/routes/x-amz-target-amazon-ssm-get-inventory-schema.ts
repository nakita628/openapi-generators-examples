import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AggregatorSchemaOnlySchema,
  GetInventorySchemaResultSchema,
  InventoryItemTypeNameFilterSchema,
  IsSubTypeSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetInventorySchemaRouter = t.router({
  postXAmzTargetAmazonSSMGetInventorySchema: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TypeName: v.intersect([
            InventoryItemTypeNameFilterSchema,
            v.pipe(v.any(), v.description('The type of inventory item to return.')),
          ]),
          Aggregator: v.intersect([
            AggregatorSchemaOnlySchema,
            v.pipe(
              v.any(),
              v.description(
                'Returns inventory schemas that support aggregation. For example, this call returns the <code>AWS:InstanceInformation</code> type, because it supports aggregation based on the <code>PlatformName</code>, <code>PlatformType</code>, and <code>PlatformVersion</code> attributes.',
              ),
            ),
          ]),
          SubType: v.intersect([
            IsSubTypeSchemaSchema,
            v.pipe(
              v.any(),
              v.description('Returns the sub-type schema for a specified inventory type.'),
            ),
          ]),
        }),
      ),
    )
    .output(GetInventorySchemaResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
