import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CapacityReservationOptionsRequestSchema,
  DefaultTargetCapacityTypeSchema,
  FleetLaunchTemplateConfigRequestSchema,
  FleetOnDemandAllocationStrategySchema,
  FleetSpotMaintenanceStrategiesRequestSchema,
  IntegerSchema,
  SpotAllocationStrategySchema,
  SpotInstanceInterruptionBehaviorSchema,
  StringSchema,
  TagSpecificationSchema,
  TargetCapacityUnitTypeSchema,
} from '../components'

export const getActionCreateFleet = os
  .route({
    method: 'GET',
    path: '/#Action=CreateFleet',
    description:
      '<p>Launches an EC2 Fleet.</p> <p>You can create a single EC2 Fleet that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet.html">EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      SpotOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AllocationStrategy: v.intersect([
                SpotAllocationStrategySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The strategy that determines how to allocate the target Spot Instance capacity across the Spot Instance pools specified by the EC2 Fleet launch configuration. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-allocation-strategy.html">Allocation strategies for Spot Instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <dl> <dt>price-capacity-optimized (recommended)</dt> <dd> <p>EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. EC2 Fleet then requests Spot Instances from the lowest priced of these pools.</p> </dd> <dt>capacity-optimized</dt> <dd> <p>EC2 Fleet identifies the pools with the highest capacity availability for the number of instances that are launching. This means that we will request Spot Instances from the pools that we believe have the lowest chance of interruption in the near term. To give certain instance types a higher chance of launching first, use <code>capacity-optimized-prioritized</code>. Set a priority for each instance type by using the <code>Priority</code> parameter for <code>LaunchTemplateOverrides</code>. You can assign the same priority to different <code>LaunchTemplateOverrides</code>. EC2 implements the priorities on a best-effort basis, but optimizes for capacity first. <code>capacity-optimized-prioritized</code> is supported only if your EC2 Fleet uses a launch template. Note that if the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>, the same priority is applied when fulfilling On-Demand capacity.</p> </dd> <dt>diversified</dt> <dd> <p>EC2 Fleet requests instances from all of the Spot Instance pools that you specify.</p> </dd> <dt>lowest-price</dt> <dd> <p>EC2 Fleet requests instances from the lowest priced Spot Instance pool that has available capacity. If the lowest priced pool doesn\'t have available capacity, the Spot Instances come from the next lowest priced pool that has available capacity. If a pool runs out of capacity before fulfilling your desired capacity, EC2 Fleet will continue to fulfill your request by drawing from the next lowest priced pool. To ensure that your desired capacity is met, you might receive Spot Instances from several pools. Because this strategy only considers instance price and not capacity availability, it might lead to high interruption rates.</p> </dd> </dl> <p>Default: <code>lowest-price</code> </p>',
                  ),
                ),
              ]),
              MaintenanceStrategies: v.intersect([
                FleetSpotMaintenanceStrategiesRequestSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The strategies for managing your Spot Instances that are at an elevated risk of being interrupted.',
                  ),
                ),
              ]),
              InstanceInterruptionBehavior: v.intersect([
                SpotInstanceInterruptionBehaviorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The behavior when a Spot Instance is interrupted.</p> <p>Default: <code>terminate</code> </p>',
                  ),
                ),
              ]),
              InstancePoolsToUseCount: v.intersect([
                IntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The number of Spot pools across which to allocate your target Spot capacity. Supported only when Spot <code>AllocationStrategy</code> is set to <code>lowest-price</code>. EC2 Fleet selects the cheapest Spot pools and evenly allocates your target Spot capacity across the number of Spot pools that you specify.</p> <p>Note that EC2 Fleet attempts to draw Spot Instances from the number of pools that you specify on a best effort basis. If a pool runs out of Spot capacity before fulfilling your target capacity, EC2 Fleet will continue to fulfill your request by drawing from the next cheapest pool. To ensure that your target capacity is met, you might receive Spot Instances from more than the number of pools that you specified. Similarly, if most of the pools have no Spot capacity, you might receive your full target capacity from fewer than the number of pools that you specified.</p>',
                  ),
                ),
              ]),
              SingleInstanceType: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates that the fleet uses a single instance type to launch all Spot Instances in the fleet.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  ),
                ),
              ]),
              SingleAvailabilityZone: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates that the fleet launches all Spot Instances into a single Availability Zone.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  ),
                ),
              ]),
              MinTargetCapacity: v.intersect([
                IntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The minimum target capacity for Spot Instances in the fleet. If the minimum target capacity is not reached, the fleet launches no instances.</p> <p>Supported only for fleets of type <code>instant</code>.</p> <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> | <code>SingleInstanceType</code> </p>',
                  ),
                ),
              ]),
              MaxTotalPrice: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The maximum amount per hour for Spot Instances that you're willing to pay. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price.</p> <important> <p>If you specify a maximum price, your Spot Instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the configuration of Spot Instances in an EC2 Fleet request.'),
        ),
      ),
      OnDemandOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AllocationStrategy: v.intersect([
                FleetOnDemandAllocationStrategySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The strategy that determines the order of the launch template overrides to use in fulfilling On-Demand capacity.</p> <p> <code>lowest-price</code> - EC2 Fleet uses price to determine the order, launching the lowest price first.</p> <p> <code>prioritized</code> - EC2 Fleet uses the priority that you assigned to each launch template override, launching the highest priority first.</p> <p>Default: <code>lowest-price</code> </p>',
                  ),
                ),
              ]),
              CapacityReservationOptions: v.intersect([
                CapacityReservationOptionsRequestSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The strategy for using unused Capacity Reservations for fulfilling On-Demand capacity.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  ),
                ),
              ]),
              SingleInstanceType: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates that the fleet uses a single instance type to launch all On-Demand Instances in the fleet.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  ),
                ),
              ]),
              SingleAvailabilityZone: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Indicates that the fleet launches all On-Demand Instances into a single Availability Zone.</p> <p>Supported only for fleets of type <code>instant</code>.</p>',
                  ),
                ),
              ]),
              MinTargetCapacity: v.intersect([
                IntegerSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The minimum target capacity for On-Demand Instances in the fleet. If the minimum target capacity is not reached, the fleet launches no instances.</p> <p>Supported only for fleets of type <code>instant</code>.</p> <p>At least one of the following must be specified: <code>SingleAvailabilityZone</code> | <code>SingleInstanceType</code> </p>',
                  ),
                ),
              ]),
              MaxTotalPrice: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The maximum amount per hour for On-Demand Instances that you're willing to pay.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes the configuration of On-Demand Instances in an EC2 Fleet.'),
        ),
      ),
      ExcessCapacityTerminationPolicy: v.optional(v.picklist(['no-termination', 'termination'])),
      LaunchTemplateConfigs: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([FleetLaunchTemplateConfigRequestSchema, v.any()])),
        v.minLength(0),
        v.maxLength(50),
      ),
      TargetCapacitySpecification: v.pipe(
        v.object({
          TotalTargetCapacity: v.intersect([
            IntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'The number of units to request, filled using <code>DefaultTargetCapacityType</code>.',
              ),
            ),
          ]),
          OnDemandTargetCapacity: v.optional(
            v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('The number of On-Demand units to request.')),
            ]),
          ),
          SpotTargetCapacity: v.optional(
            v.intersect([
              IntegerSchema,
              v.pipe(v.any(), v.description('The number of Spot units to request.')),
            ]),
          ),
          DefaultTargetCapacityType: v.optional(
            v.intersect([
              DefaultTargetCapacityTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The default <code>TotalTargetCapacity</code>, which is either <code>Spot</code> or <code>On-Demand</code>.',
                ),
              ),
            ]),
          ),
          TargetCapacityUnitType: v.optional(
            v.intersect([
              TargetCapacityUnitTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The unit for the target capacity. <code>TargetCapacityUnitType</code> can only be specified when <code>InstanceRequirements</code> is specified.</p> <p>Default: <code>units</code> (translates to number of instances)</p>',
                ),
              ),
            ]),
          ),
        }),
        v.description(
          '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
        ),
      ),
      TerminateInstancesWithExpiration: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Type: v.optional(v.picklist(['request', 'maintain', 'instant'])),
      ValidFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ValidUntil: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ReplaceUnhealthyInstances: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Context: v.optional(v.string()),
      Action: v.literal('CreateFleet'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateFleet = os
  .route({
    method: 'POST',
    path: '/#Action=CreateFleet',
    description:
      '<p>Launches an EC2 Fleet.</p> <p>You can create a single EC2 Fleet that includes multiple launch specifications that vary by instance type, AMI, Availability Zone, or subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet.html">EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateFleet'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
