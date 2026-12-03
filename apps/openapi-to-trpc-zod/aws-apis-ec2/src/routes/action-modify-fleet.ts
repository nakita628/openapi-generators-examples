import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DefaultTargetCapacityTypeSchema,
  FleetLaunchTemplateConfigRequestSchema,
  IntegerSchema,
  TargetCapacityUnitTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyFleetRouter = t.router({
  getActionModifyFleet: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ExcessCapacityTerminationPolicy: z.enum(['no-termination', 'termination']).exactOptional(),
        LaunchTemplateConfig: z
          .array(z.intersection(FleetLaunchTemplateConfigRequestSchema, z.any()))
          .min(0)
          .max(50)
          .exactOptional(),
        FleetId: z.string(),
        TargetCapacitySpecification: z
          .object({
            TotalTargetCapacity: z.intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    'The number of units to request, filled using <code>DefaultTargetCapacityType</code>.',
                }),
            ),
            OnDemandTargetCapacity: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of On-Demand units to request.' }),
              )
              .exactOptional(),
            SpotTargetCapacity: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The number of Spot units to request.' }),
              )
              .exactOptional(),
            DefaultTargetCapacityType: z
              .intersection(
                DefaultTargetCapacityTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The default <code>TotalTargetCapacity</code>, which is either <code>Spot</code> or <code>On-Demand</code>.',
                  }),
              )
              .exactOptional(),
            TargetCapacityUnitType: z
              .intersection(
                TargetCapacityUnitTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The unit for the target capacity. <code>TargetCapacityUnitType</code> can only be specified when <code>InstanceRequirements</code> is specified.</p> <p>Default: <code>units</code> (translates to number of instances)</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
          })
          .exactOptional(),
        Context: z.string().exactOptional(),
        Action: z.literal('ModifyFleet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyFleet: t.procedure
    .input(z.object({ Action: z.literal('ModifyFleet'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
