import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArchitectureTypeSetSchema,
  InstanceRequirementsRequestSchema,
  StringSchema,
  VirtualizationTypeSetSchema,
} from '../components'

export const getActionGetSpotPlacementScores = os
  .route({
    method: 'GET',
    path: '/#Action=GetSpotPlacementScores',
    description:
      '<p>Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements.</p> <p>You can specify your compute requirements either by using <code>InstanceRequirementsWithMetadata</code> and letting Amazon EC2 choose the optimal instance types to fulfill your Spot request, or you can specify the instance types by using <code>InstanceTypes</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the Amazon EC2 User Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).min(0).max(1000),
        )
        .exactOptional(),
      TargetCapacity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000000000),
      ),
      TargetCapacityUnitType: z.enum(['vcpu', 'memory-mib', 'units']).exactOptional(),
      SingleAvailabilityZone: z.stringbool().exactOptional(),
      RegionName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).min(0).max(10),
        )
        .exactOptional(),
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
      DryRun: z.stringbool().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(10).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetSpotPlacementScores'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSpotPlacementScores = os
  .route({
    method: 'POST',
    path: '/#Action=GetSpotPlacementScores',
    description:
      '<p>Calculates the Spot placement score for a Region or Availability Zone based on the specified target capacity and compute requirements.</p> <p>You can specify your compute requirements either by using <code>InstanceRequirementsWithMetadata</code> and letting Amazon EC2 choose the optimal instance types to fulfill your Spot request, or you can specify the instance types by using <code>InstanceTypes</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the Amazon EC2 User Guide.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetSpotPlacementScores'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
