import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        InstanceType: z.array(StringSchema).min(0).max(1000).exactOptional(),
        TargetCapacity: z.int().min(1).max(2000000000),
        TargetCapacityUnitType: z.enum(['vcpu', 'memory-mib', 'units']).exactOptional(),
        SingleAvailabilityZone: z.boolean().exactOptional(),
        RegionName: z.array(StringSchema).min(0).max(10).exactOptional(),
        InstanceRequirementsWithMetadata: z
          .object({
            ArchitectureTypes: z
              .intersection(
                ArchitectureTypeSetSchema,
                z.any().meta({ description: 'The architecture type.' }),
              )
              .exactOptional(),
            VirtualizationTypes: z
              .intersection(
                VirtualizationTypeSetSchema,
                z.any().meta({ description: 'The virtualization type.' }),
              )
              .exactOptional(),
            InstanceRequirements: z
              .intersection(
                InstanceRequirementsRequestSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "<p>The architecture type, virtualization type, and other attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <p>If you specify <code>InstanceRequirementsWithMetadataRequest</code>, you can't specify <code>InstanceTypes</code>.</p>",
          })
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().min(10).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetSpotPlacementScores'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSpotPlacementScores: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('GetSpotPlacementScores'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
