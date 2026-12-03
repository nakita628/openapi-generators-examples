import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArchitectureTypeSetSchema,
  InstanceRequirementsRequestSchema,
  StringSchema,
  VirtualizationTypeSetSchema,
} from '../components'

const t = initTRPC.create()

export const ActionGetSpotPlacementScoresRouter = t.router({
  getActionGetSpotPlacementScores: t.procedure
    .input(
      v.object({
        InstanceType: v.optional(v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(1000))),
        TargetCapacity: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000000000)),
        TargetCapacityUnitType: v.optional(v.picklist(['vcpu', 'memory-mib', 'units'])),
        SingleAvailabilityZone: v.optional(v.boolean()),
        RegionName: v.optional(v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(10))),
        InstanceRequirementsWithMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ArchitectureTypes: v.intersect([
                  ArchitectureTypeSetSchema,
                  v.pipe(v.any(), v.description('The architecture type.')),
                ]),
                VirtualizationTypes: v.intersect([
                  VirtualizationTypeSetSchema,
                  v.pipe(v.any(), v.description('The virtualization type.')),
                ]),
                InstanceRequirements: v.intersect([
                  InstanceRequirementsRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
            ),
          ),
        ),
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetSpotPlacementScores'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSpotPlacementScores: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetSpotPlacementScores'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
