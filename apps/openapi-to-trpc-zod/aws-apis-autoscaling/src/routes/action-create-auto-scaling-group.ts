import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstancesDistributionSchema,
  LaunchTemplateNameSchema,
  LaunchTemplateSchema,
  LifecycleHookSpecificationSchema,
  TagSchema,
  TrafficSourceIdentifierSchema,
  XmlStringMaxLen1600Schema,
  XmlStringMaxLen255Schema,
  XmlStringMaxLen511Schema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateAutoScalingGroupRouter = t.router({
  getActionCreateAutoScalingGroup: t.procedure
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
        InstanceId: z.string().min(1).max(19).exactOptional(),
        MinSize: z.int(),
        MaxSize: z.int(),
        DesiredCapacity: z.int().exactOptional(),
        DefaultCooldown: z.int().exactOptional(),
        AvailabilityZones: z.array(XmlStringMaxLen255Schema).exactOptional(),
        LoadBalancerNames: z.array(XmlStringMaxLen255Schema).exactOptional(),
        TargetGroupARNs: z.array(XmlStringMaxLen511Schema).exactOptional(),
        HealthCheckType: z.string().min(1).max(32).exactOptional(),
        HealthCheckGracePeriod: z.int().exactOptional(),
        PlacementGroup: z.string().min(1).max(255).exactOptional(),
        VPCZoneIdentifier: z.string().min(1).max(2047).exactOptional(),
        TerminationPolicies: z.array(XmlStringMaxLen1600Schema).exactOptional(),
        NewInstancesProtectedFromScaleIn: z.boolean().exactOptional(),
        CapacityRebalance: z.boolean().exactOptional(),
        LifecycleHookSpecificationList: z.array(LifecycleHookSpecificationSchema).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        ServiceLinkedRoleARN: z.string().min(1).max(1600).exactOptional(),
        MaxInstanceLifetime: z.int().exactOptional(),
        Context: z.string().exactOptional(),
        DesiredCapacityType: z.string().min(1).max(255).exactOptional(),
        DefaultInstanceWarmup: z.int().exactOptional(),
        TrafficSources: z.array(TrafficSourceIdentifierSchema).exactOptional(),
        Action: z.literal('CreateAutoScalingGroup'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAutoScalingGroup: t.procedure
    .input(
      z.object({ Action: z.literal('CreateAutoScalingGroup'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
