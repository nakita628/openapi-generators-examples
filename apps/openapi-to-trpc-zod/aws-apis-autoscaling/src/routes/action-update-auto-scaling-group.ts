import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstancesDistributionSchema,
  LaunchTemplateNameSchema,
  LaunchTemplateSchema,
  XmlStringMaxLen1600Schema,
  XmlStringMaxLen255Schema,
} from '../components'

const t = initTRPC.create()

export const ActionUpdateAutoScalingGroupRouter = t.router({
  getActionUpdateAutoScalingGroup: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        LaunchConfigurationName: z.string().min(1).max(255).exactOptional(),
        LaunchTemplate: z
          .object({
            LaunchTemplateId: z
              .intersection(
                XmlStringMaxLen255Schema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                  }),
              )
              .exactOptional(),
            LaunchTemplateName: z
              .intersection(
                LaunchTemplateNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                  }),
              )
              .exactOptional(),
            Version: z
              .intersection(
                XmlStringMaxLen255Schema,
                z
                  .any()
                  .meta({
                    description:
                      'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          })
          .exactOptional(),
        MixedInstancesPolicy: z
          .object({
            LaunchTemplate: z
              .intersection(
                LaunchTemplateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                  }),
              )
              .exactOptional(),
            InstancesDistribution: z
              .intersection(
                InstancesDistributionSchema,
                z.any().meta({ description: 'The instances distribution.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          })
          .exactOptional(),
        MinSize: z.int().exactOptional(),
        MaxSize: z.int().exactOptional(),
        DesiredCapacity: z.int().exactOptional(),
        DefaultCooldown: z.int().exactOptional(),
        AvailabilityZones: z.array(XmlStringMaxLen255Schema).exactOptional(),
        HealthCheckType: z.string().min(1).max(32).exactOptional(),
        HealthCheckGracePeriod: z.int().exactOptional(),
        PlacementGroup: z.string().min(1).max(255).exactOptional(),
        VPCZoneIdentifier: z.string().min(1).max(2047).exactOptional(),
        TerminationPolicies: z.array(XmlStringMaxLen1600Schema).exactOptional(),
        NewInstancesProtectedFromScaleIn: z.boolean().exactOptional(),
        ServiceLinkedRoleARN: z.string().min(1).max(1600).exactOptional(),
        MaxInstanceLifetime: z.int().exactOptional(),
        CapacityRebalance: z.boolean().exactOptional(),
        Context: z.string().exactOptional(),
        DesiredCapacityType: z.string().min(1).max(255).exactOptional(),
        DefaultInstanceWarmup: z.int().exactOptional(),
        Action: z.literal('UpdateAutoScalingGroup'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAutoScalingGroup: t.procedure
    .input(
      z.object({ Action: z.literal('UpdateAutoScalingGroup'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
