import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        LaunchConfigurationName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        LaunchTemplate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LaunchTemplateId: v.intersect([
                  XmlStringMaxLen255Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ID of the launch template. To get the template ID, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                    ),
                  ),
                ]),
                LaunchTemplateName: v.intersect([
                  LaunchTemplateNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The name of the launch template. To get the template name, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplates.html">DescribeLaunchTemplates</a> API operation. New launch templates can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">CreateLaunchTemplate</a> API. </p> <p>Conditional: You must specify either a <code>LaunchTemplateId</code> or a <code>LaunchTemplateName</code>.</p>',
                    ),
                  ),
                ]),
                Version: v.intersect([
                  XmlStringMaxLen255Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The version number, <code>$Latest</code>, or <code>$Default</code>. To get the version number, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeLaunchTemplateVersions.html">DescribeLaunchTemplateVersions</a> API operation. New launch template versions can be created using the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplateVersion.html">CreateLaunchTemplateVersion</a> API. If the value is <code>$Latest</code>, Amazon EC2 Auto Scaling selects the latest version of the launch template when launching instances. If the value is <code>$Default</code>, Amazon EC2 Auto Scaling selects the default version of the launch template when launching instances. The default value is <code>$Default</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes the launch template and the version of the launch template that Amazon EC2 Auto Scaling uses to launch Amazon EC2 instances. For more information about launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchTemplates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
            ),
          ),
        ),
        MixedInstancesPolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LaunchTemplate: v.intersect([
                  LaunchTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more launch templates and the instance types (overrides) that are used to launch EC2 instances to fulfill On-Demand and Spot capacities.',
                    ),
                  ),
                ]),
                InstancesDistribution: v.intersect([
                  InstancesDistributionSchema,
                  v.pipe(v.any(), v.description('The instances distribution.')),
                ]),
              }),
            ),
            v.description(
              '<p>Use this structure to launch multiple instance types and On-Demand Instances and Spot Instances within a single Auto Scaling group.</p> <p>A mixed instances policy contains information that Amazon EC2 Auto Scaling can use to launch instances and help optimize your costs. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-mixed-instances-groups.html">Auto Scaling groups with multiple instance types and purchase options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
        InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        MinSize: v.pipe(v.number(), v.integer()),
        MaxSize: v.pipe(v.number(), v.integer()),
        DesiredCapacity: v.optional(v.pipe(v.number(), v.integer())),
        DefaultCooldown: v.optional(v.pipe(v.number(), v.integer())),
        AvailabilityZones: v.optional(v.array(XmlStringMaxLen255Schema)),
        LoadBalancerNames: v.optional(v.array(XmlStringMaxLen255Schema)),
        TargetGroupARNs: v.optional(v.array(XmlStringMaxLen511Schema)),
        HealthCheckType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        HealthCheckGracePeriod: v.optional(v.pipe(v.number(), v.integer())),
        PlacementGroup: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        VPCZoneIdentifier: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2047)),
        ),
        TerminationPolicies: v.optional(v.array(XmlStringMaxLen1600Schema)),
        NewInstancesProtectedFromScaleIn: v.optional(v.boolean()),
        CapacityRebalance: v.optional(v.boolean()),
        LifecycleHookSpecificationList: v.optional(v.array(LifecycleHookSpecificationSchema)),
        Tags: v.optional(v.array(TagSchema)),
        ServiceLinkedRoleARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        ),
        MaxInstanceLifetime: v.optional(v.pipe(v.number(), v.integer())),
        Context: v.optional(v.string()),
        DesiredCapacityType: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        DefaultInstanceWarmup: v.optional(v.pipe(v.number(), v.integer())),
        TrafficSources: v.optional(v.array(TrafficSourceIdentifierSchema)),
        Action: v.literal('CreateAutoScalingGroup'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAutoScalingGroup: t.procedure
    .input(
      v.object({ Action: v.literal('CreateAutoScalingGroup'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
