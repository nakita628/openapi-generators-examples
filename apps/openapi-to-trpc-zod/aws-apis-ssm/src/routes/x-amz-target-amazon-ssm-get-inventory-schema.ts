import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
