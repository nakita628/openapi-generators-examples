import { os } from '@orpc/server'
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

export const getActionCreateAutoScalingGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateAutoScalingGroup',
    description:
      '<p> <b>We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2.</b> </p> <p>Creates an Auto Scaling group with the specified name and attributes. </p> <p>If you exceed your maximum limit of Auto Scaling groups, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For introductory exercises for creating an Auto Scaling group, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/GettingStartedTutorial.html">Getting started with Amazon EC2 Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-register-lbs-with-asg.html">Tutorial: Set up a scaled and load-balanced application</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroup.html">Auto Scaling groups</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Every Auto Scaling group has three size properties (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.</p>',
    successDescription: 'Success',
  })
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
      MinSize: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      MaxSize: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      DesiredCapacity: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DefaultCooldown: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      AvailabilityZones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      LoadBalancerNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      TargetGroupARNs: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen511Schema),
        )
        .exactOptional(),
      HealthCheckType: z.string().min(1).max(32).exactOptional(),
      HealthCheckGracePeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PlacementGroup: z.string().min(1).max(255).exactOptional(),
      VPCZoneIdentifier: z.string().min(1).max(2047).exactOptional(),
      TerminationPolicies: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen1600Schema),
        )
        .exactOptional(),
      NewInstancesProtectedFromScaleIn: z.stringbool().exactOptional(),
      CapacityRebalance: z.stringbool().exactOptional(),
      LifecycleHookSpecificationList: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LifecycleHookSpecificationSchema),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema),
        )
        .exactOptional(),
      ServiceLinkedRoleARN: z.string().min(1).max(1600).exactOptional(),
      MaxInstanceLifetime: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Context: z.string().exactOptional(),
      DesiredCapacityType: z.string().min(1).max(255).exactOptional(),
      DefaultInstanceWarmup: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      TrafficSources: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TrafficSourceIdentifierSchema),
        )
        .exactOptional(),
      Action: z.literal('CreateAutoScalingGroup'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateAutoScalingGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateAutoScalingGroup',
    description:
      '<p> <b>We strongly recommend using a launch template when calling this operation to ensure full functionality for Amazon EC2 Auto Scaling and Amazon EC2.</b> </p> <p>Creates an Auto Scaling group with the specified name and attributes. </p> <p>If you exceed your maximum limit of Auto Scaling groups, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For introductory exercises for creating an Auto Scaling group, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/GettingStartedTutorial.html">Getting started with Amazon EC2 Auto Scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-register-lbs-with-asg.html">Tutorial: Set up a scaled and load-balanced application</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/AutoScalingGroup.html">Auto Scaling groups</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>Every Auto Scaling group has three size properties (<code>DesiredCapacity</code>, <code>MaxSize</code>, and <code>MinSize</code>). Usually, you set these sizes based on a specific number of instances. However, if you configure a mixed instances policy that defines weights for the instance types, you must specify these sizes with the same units that you use for weighting instances.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateAutoScalingGroup'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
