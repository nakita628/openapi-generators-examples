import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LaunchConfigurationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ImageId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      KeyName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      SecurityGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringSchema),
        ),
      ),
      ClassicLinkVPCId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      ClassicLinkVPCSecurityGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen255Schema),
        ),
      ),
      UserData: v.optional(v.pipe(v.string(), v.maxCodePoints(21847))),
      InstanceId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
      InstanceType: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      KernelId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      RamdiskId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      BlockDeviceMappings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BlockDeviceMappingSchema),
        ),
      ),
      InstanceMonitoring: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Enabled: v.intersect([
                MonitoringEnabledSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If <code>true</code>, detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Describes whether detailed monitoring is enabled for the Auto Scaling instances.',
          ),
        ),
      ),
      SpotPrice: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      IamInstanceProfile: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600))),
      EbsOptimized: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      AssociatePublicIpAddress: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PlacementTenancy: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
      MetadataOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              HttpTokens: v.intersect([
                InstanceMetadataHttpTokensStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose to retrieve instance metadata with or without a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns the version 2.0 credentials; the version 1.0 credentials are not available.</p>',
                  ),
                ),
              ]),
              HttpPutResponseHopLimit: v.intersect([
                InstanceMetadataHttpPutResponseHopLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p>',
                  ),
                ),
              ]),
              HttpEndpoint: v.intersect([
                InstanceMetadataEndpointStateSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>This parameter enables or disables the HTTP metadata endpoint on your instances. If the parameter is not specified, the default state is <code>enabled</code>.</p> <note> <p>If you specify a value of <code>disabled</code>, you will not be able to access your instance metadata. </p> </note>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The metadata options for the instances. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-config.html#launch-configurations-imds">Configuring the Instance Metadata Options</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.',
          ),
        ),
      ),
      Action: v.literal('CreateLaunchConfiguration'),
      Version: v.literal('2011-01-01'),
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
    v.object({ Action: v.literal('CreateLaunchConfiguration'), Version: v.literal('2011-01-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
