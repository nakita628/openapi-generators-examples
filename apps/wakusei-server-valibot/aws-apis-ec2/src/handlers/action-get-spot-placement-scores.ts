import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
          v.minLength(0),
          v.maxLength(1000),
        ),
      ),
      TargetCapacity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2000000000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2000000000),
      ),
      TargetCapacityUnitType: v.optional(v.picklist(['vcpu', 'memory-mib', 'units'])),
      SingleAvailabilityZone: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      RegionName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
          v.minLength(0),
          v.maxLength(10),
        ),
      ),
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
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('GetSpotPlacementScores'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('GetSpotPlacementScores'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
