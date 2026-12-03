import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlockDeviceMappingSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataHttpPutResponseHopLimitSchema,
  InstanceMetadataHttpTokensStateSchema,
  MonitoringEnabledSchema,
  XmlStringMaxLen255Schema,
  XmlStringSchema,
} from '../components'

export const getActionCreateLaunchConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLaunchConfiguration',
    description:
      '<p>Creates a launch configuration.</p> <p>If you exceed your maximum limit of launch configurations, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchConfiguration.html">Launch configurations</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group using either a launch template or a launch configuration. We strongly recommend that you do not use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling or Amazon EC2. For information about using launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LaunchConfigurationName: z.string().min(1).max(255),
      ImageId: z.string().min(1).max(255).exactOptional(),
      KeyName: z.string().min(1).max(255).exactOptional(),
      SecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringSchema),
        )
        .exactOptional(),
      ClassicLinkVPCId: z.string().min(1).max(255).exactOptional(),
      ClassicLinkVPCSecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen255Schema),
        )
        .exactOptional(),
      UserData: z.string().max(21847).exactOptional(),
      InstanceId: z.string().min(1).max(19).exactOptional(),
      InstanceType: z.string().min(1).max(255).exactOptional(),
      KernelId: z.string().min(1).max(255).exactOptional(),
      RamdiskId: z.string().min(1).max(255).exactOptional(),
      BlockDeviceMappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BlockDeviceMappingSchema),
        )
        .exactOptional(),
      InstanceMonitoring: z
        .object({
          Enabled: z
            .intersection(
              MonitoringEnabledSchema,
              z
                .any()
                .meta({
                  description:
                    'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
        })
        .exactOptional(),
      SpotPrice: z.string().min(1).max(255).exactOptional(),
      IamInstanceProfile: z.string().min(1).max(1600).exactOptional(),
      EbsOptimized: z.stringbool().exactOptional(),
      AssociatePublicIpAddress: z.stringbool().exactOptional(),
      PlacementTenancy: z.string().min(1).max(64).exactOptional(),
      MetadataOptions: z
        .object({
          HttpTokens: z
            .intersection(
              InstanceMetadataHttpTokensStateSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
                }),
            )
            .exactOptional(),
          HttpPutResponseHopLimit: z
            .intersection(
              InstanceMetadataHttpPutResponseHopLimitSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
                }),
            )
            .exactOptional(),
          HttpEndpoint: z
            .intersection(
              InstanceMetadataEndpointStateSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
        })
        .exactOptional(),
      Action: z.literal('CreateLaunchConfiguration'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLaunchConfiguration',
    description:
      '<p>Creates a launch configuration.</p> <p>If you exceed your maximum limit of launch configurations, the call fails. To query this limit, call the <a>DescribeAccountLimits</a> API. For information about updating this limit, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/LaunchConfiguration.html">Launch configurations</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <note> <p>Amazon EC2 Auto Scaling configures instances launched as part of an Auto Scaling group using either a launch template or a launch configuration. We strongly recommend that you do not use launch configurations. They do not provide full functionality for Amazon EC2 Auto Scaling or Amazon EC2. For information about using launch templates, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html">Launch templates</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateLaunchConfiguration'), Version: z.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
