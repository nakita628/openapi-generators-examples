import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlockDeviceMappingSchema,
  BooleanSchema,
  CapacityReservationPreferenceSchema,
  CapacityReservationTargetSchema,
  ElasticGpuSpecificationSchema,
  ElasticInferenceAcceleratorSchema,
  HostnameTypeSchema,
  HttpTokensStateSchema,
  InstanceAutoRecoveryStateSchema,
  InstanceIpv6AddressSchema,
  InstanceMetadataEndpointStateSchema,
  InstanceMetadataProtocolStateSchema,
  InstanceMetadataTagsStateSchema,
  InstanceNetworkInterfaceSpecificationSchema,
  IntegerSchema,
  LaunchTemplateIdSchema,
  LicenseConfigurationRequestSchema,
  MarketTypeSchema,
  PlacementGroupIdSchema,
  PlacementGroupNameSchema,
  SecurityGroupIdSchema,
  SecurityGroupNameSchema,
  SpotMarketOptionsSchema,
  StringSchema,
  TagSpecificationSchema,
  TenancySchema,
} from '../components'

export const getActionRunInstances = os
  .route({
    method: 'GET',
    path: '/#Action=RunInstances',
    description:
      '<p>Launches the specified number of instances using an AMI for which you have permissions.</p> <p>You can specify a number of options, or leave the default options. The following rules apply:</p> <ul> <li> <p>[EC2-VPC] If you don\'t specify a subnet ID, we choose a default subnet from your default VPC for you. If you don\'t have a default VPC, you must specify a subnet ID in the request.</p> </li> <li> <p>[EC2-Classic] If don\'t specify an Availability Zone, we choose one for you.</p> </li> <li> <p>Some instance types must be launched into a VPC. If you do not have a default VPC, or if you do not specify a subnet ID, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-vpc.html#vpc-only-instance-types">Instance types available only in a VPC</a>.</p> </li> <li> <p>[EC2-VPC] All instances have a network interface with a primary private IPv4 address. If you don\'t specify this address, we choose one from the IPv4 range of your subnet.</p> </li> <li> <p>Not all instance types support IPv6 addresses. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a>.</p> </li> <li> <p>If you don\'t specify a security group ID, we use the default security group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Security groups</a>.</p> </li> <li> <p>If any of the AMIs have a product code attached for which the user has not subscribed, the request fails.</p> </li> </ul> <p>You can create a <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">launch template</a>, which is a resource that contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify the launch template instead of specifying the launch parameters.</p> <p>To ensure faster instance launches, break up large requests into smaller batches. For example, create five separate launch requests for 100 instances each instead of one launch request for 500 instances.</p> <p>An instance is ready for you to use when it\'s in the <code>running</code> state. You can check the state of your instance using <a>DescribeInstances</a>. You can tag instances and EBS volumes during launch, after launch, or both. For more information, see <a>CreateTags</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a>.</p> <p>Linux instances have access to the public key of the key pair at boot. You can use this key to provide secure access to the instance. Amazon EC2 public images use this feature to provide secure access without passwords. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Key pairs</a>.</p> <p>For troubleshooting, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_InstanceStraightToTerminated.html">What to do if an instance immediately terminates</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html">Troubleshooting connecting to your instance</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      BlockDeviceMapping: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(BlockDeviceMappingSchema, z.any())),
        )
        .exactOptional(),
      ImageId: z.string().exactOptional(),
      InstanceType: z
        .enum([
          'a1.medium',
          'a1.large',
          'a1.xlarge',
          'a1.2xlarge',
          'a1.4xlarge',
          'a1.metal',
          'c1.medium',
          'c1.xlarge',
          'c3.large',
          'c3.xlarge',
          'c3.2xlarge',
          'c3.4xlarge',
          'c3.8xlarge',
          'c4.large',
          'c4.xlarge',
          'c4.2xlarge',
          'c4.4xlarge',
          'c4.8xlarge',
          'c5.large',
          'c5.xlarge',
          'c5.2xlarge',
          'c5.4xlarge',
          'c5.9xlarge',
          'c5.12xlarge',
          'c5.18xlarge',
          'c5.24xlarge',
          'c5.metal',
          'c5a.large',
          'c5a.xlarge',
          'c5a.2xlarge',
          'c5a.4xlarge',
          'c5a.8xlarge',
          'c5a.12xlarge',
          'c5a.16xlarge',
          'c5a.24xlarge',
          'c5ad.large',
          'c5ad.xlarge',
          'c5ad.2xlarge',
          'c5ad.4xlarge',
          'c5ad.8xlarge',
          'c5ad.12xlarge',
          'c5ad.16xlarge',
          'c5ad.24xlarge',
          'c5d.large',
          'c5d.xlarge',
          'c5d.2xlarge',
          'c5d.4xlarge',
          'c5d.9xlarge',
          'c5d.12xlarge',
          'c5d.18xlarge',
          'c5d.24xlarge',
          'c5d.metal',
          'c5n.large',
          'c5n.xlarge',
          'c5n.2xlarge',
          'c5n.4xlarge',
          'c5n.9xlarge',
          'c5n.18xlarge',
          'c5n.metal',
          'c6g.medium',
          'c6g.large',
          'c6g.xlarge',
          'c6g.2xlarge',
          'c6g.4xlarge',
          'c6g.8xlarge',
          'c6g.12xlarge',
          'c6g.16xlarge',
          'c6g.metal',
          'c6gd.medium',
          'c6gd.large',
          'c6gd.xlarge',
          'c6gd.2xlarge',
          'c6gd.4xlarge',
          'c6gd.8xlarge',
          'c6gd.12xlarge',
          'c6gd.16xlarge',
          'c6gd.metal',
          'c6gn.medium',
          'c6gn.large',
          'c6gn.xlarge',
          'c6gn.2xlarge',
          'c6gn.4xlarge',
          'c6gn.8xlarge',
          'c6gn.12xlarge',
          'c6gn.16xlarge',
          'c6i.large',
          'c6i.xlarge',
          'c6i.2xlarge',
          'c6i.4xlarge',
          'c6i.8xlarge',
          'c6i.12xlarge',
          'c6i.16xlarge',
          'c6i.24xlarge',
          'c6i.32xlarge',
          'c6i.metal',
          'cc1.4xlarge',
          'cc2.8xlarge',
          'cg1.4xlarge',
          'cr1.8xlarge',
          'd2.xlarge',
          'd2.2xlarge',
          'd2.4xlarge',
          'd2.8xlarge',
          'd3.xlarge',
          'd3.2xlarge',
          'd3.4xlarge',
          'd3.8xlarge',
          'd3en.xlarge',
          'd3en.2xlarge',
          'd3en.4xlarge',
          'd3en.6xlarge',
          'd3en.8xlarge',
          'd3en.12xlarge',
          'dl1.24xlarge',
          'f1.2xlarge',
          'f1.4xlarge',
          'f1.16xlarge',
          'g2.2xlarge',
          'g2.8xlarge',
          'g3.4xlarge',
          'g3.8xlarge',
          'g3.16xlarge',
          'g3s.xlarge',
          'g4ad.xlarge',
          'g4ad.2xlarge',
          'g4ad.4xlarge',
          'g4ad.8xlarge',
          'g4ad.16xlarge',
          'g4dn.xlarge',
          'g4dn.2xlarge',
          'g4dn.4xlarge',
          'g4dn.8xlarge',
          'g4dn.12xlarge',
          'g4dn.16xlarge',
          'g4dn.metal',
          'g5.xlarge',
          'g5.2xlarge',
          'g5.4xlarge',
          'g5.8xlarge',
          'g5.12xlarge',
          'g5.16xlarge',
          'g5.24xlarge',
          'g5.48xlarge',
          'g5g.xlarge',
          'g5g.2xlarge',
          'g5g.4xlarge',
          'g5g.8xlarge',
          'g5g.16xlarge',
          'g5g.metal',
          'hi1.4xlarge',
          'hpc6a.48xlarge',
          'hs1.8xlarge',
          'h1.2xlarge',
          'h1.4xlarge',
          'h1.8xlarge',
          'h1.16xlarge',
          'i2.xlarge',
          'i2.2xlarge',
          'i2.4xlarge',
          'i2.8xlarge',
          'i3.large',
          'i3.xlarge',
          'i3.2xlarge',
          'i3.4xlarge',
          'i3.8xlarge',
          'i3.16xlarge',
          'i3.metal',
          'i3en.large',
          'i3en.xlarge',
          'i3en.2xlarge',
          'i3en.3xlarge',
          'i3en.6xlarge',
          'i3en.12xlarge',
          'i3en.24xlarge',
          'i3en.metal',
          'im4gn.large',
          'im4gn.xlarge',
          'im4gn.2xlarge',
          'im4gn.4xlarge',
          'im4gn.8xlarge',
          'im4gn.16xlarge',
          'inf1.xlarge',
          'inf1.2xlarge',
          'inf1.6xlarge',
          'inf1.24xlarge',
          'is4gen.medium',
          'is4gen.large',
          'is4gen.xlarge',
          'is4gen.2xlarge',
          'is4gen.4xlarge',
          'is4gen.8xlarge',
          'm1.small',
          'm1.medium',
          'm1.large',
          'm1.xlarge',
          'm2.xlarge',
          'm2.2xlarge',
          'm2.4xlarge',
          'm3.medium',
          'm3.large',
          'm3.xlarge',
          'm3.2xlarge',
          'm4.large',
          'm4.xlarge',
          'm4.2xlarge',
          'm4.4xlarge',
          'm4.10xlarge',
          'm4.16xlarge',
          'm5.large',
          'm5.xlarge',
          'm5.2xlarge',
          'm5.4xlarge',
          'm5.8xlarge',
          'm5.12xlarge',
          'm5.16xlarge',
          'm5.24xlarge',
          'm5.metal',
          'm5a.large',
          'm5a.xlarge',
          'm5a.2xlarge',
          'm5a.4xlarge',
          'm5a.8xlarge',
          'm5a.12xlarge',
          'm5a.16xlarge',
          'm5a.24xlarge',
          'm5ad.large',
          'm5ad.xlarge',
          'm5ad.2xlarge',
          'm5ad.4xlarge',
          'm5ad.8xlarge',
          'm5ad.12xlarge',
          'm5ad.16xlarge',
          'm5ad.24xlarge',
          'm5d.large',
          'm5d.xlarge',
          'm5d.2xlarge',
          'm5d.4xlarge',
          'm5d.8xlarge',
          'm5d.12xlarge',
          'm5d.16xlarge',
          'm5d.24xlarge',
          'm5d.metal',
          'm5dn.large',
          'm5dn.xlarge',
          'm5dn.2xlarge',
          'm5dn.4xlarge',
          'm5dn.8xlarge',
          'm5dn.12xlarge',
          'm5dn.16xlarge',
          'm5dn.24xlarge',
          'm5dn.metal',
          'm5n.large',
          'm5n.xlarge',
          'm5n.2xlarge',
          'm5n.4xlarge',
          'm5n.8xlarge',
          'm5n.12xlarge',
          'm5n.16xlarge',
          'm5n.24xlarge',
          'm5n.metal',
          'm5zn.large',
          'm5zn.xlarge',
          'm5zn.2xlarge',
          'm5zn.3xlarge',
          'm5zn.6xlarge',
          'm5zn.12xlarge',
          'm5zn.metal',
          'm6a.large',
          'm6a.xlarge',
          'm6a.2xlarge',
          'm6a.4xlarge',
          'm6a.8xlarge',
          'm6a.12xlarge',
          'm6a.16xlarge',
          'm6a.24xlarge',
          'm6a.32xlarge',
          'm6a.48xlarge',
          'm6g.metal',
          'm6g.medium',
          'm6g.large',
          'm6g.xlarge',
          'm6g.2xlarge',
          'm6g.4xlarge',
          'm6g.8xlarge',
          'm6g.12xlarge',
          'm6g.16xlarge',
          'm6gd.metal',
          'm6gd.medium',
          'm6gd.large',
          'm6gd.xlarge',
          'm6gd.2xlarge',
          'm6gd.4xlarge',
          'm6gd.8xlarge',
          'm6gd.12xlarge',
          'm6gd.16xlarge',
          'm6i.large',
          'm6i.xlarge',
          'm6i.2xlarge',
          'm6i.4xlarge',
          'm6i.8xlarge',
          'm6i.12xlarge',
          'm6i.16xlarge',
          'm6i.24xlarge',
          'm6i.32xlarge',
          'm6i.metal',
          'mac1.metal',
          'p2.xlarge',
          'p2.8xlarge',
          'p2.16xlarge',
          'p3.2xlarge',
          'p3.8xlarge',
          'p3.16xlarge',
          'p3dn.24xlarge',
          'p4d.24xlarge',
          'r3.large',
          'r3.xlarge',
          'r3.2xlarge',
          'r3.4xlarge',
          'r3.8xlarge',
          'r4.large',
          'r4.xlarge',
          'r4.2xlarge',
          'r4.4xlarge',
          'r4.8xlarge',
          'r4.16xlarge',
          'r5.large',
          'r5.xlarge',
          'r5.2xlarge',
          'r5.4xlarge',
          'r5.8xlarge',
          'r5.12xlarge',
          'r5.16xlarge',
          'r5.24xlarge',
          'r5.metal',
          'r5a.large',
          'r5a.xlarge',
          'r5a.2xlarge',
          'r5a.4xlarge',
          'r5a.8xlarge',
          'r5a.12xlarge',
          'r5a.16xlarge',
          'r5a.24xlarge',
          'r5ad.large',
          'r5ad.xlarge',
          'r5ad.2xlarge',
          'r5ad.4xlarge',
          'r5ad.8xlarge',
          'r5ad.12xlarge',
          'r5ad.16xlarge',
          'r5ad.24xlarge',
          'r5b.large',
          'r5b.xlarge',
          'r5b.2xlarge',
          'r5b.4xlarge',
          'r5b.8xlarge',
          'r5b.12xlarge',
          'r5b.16xlarge',
          'r5b.24xlarge',
          'r5b.metal',
          'r5d.large',
          'r5d.xlarge',
          'r5d.2xlarge',
          'r5d.4xlarge',
          'r5d.8xlarge',
          'r5d.12xlarge',
          'r5d.16xlarge',
          'r5d.24xlarge',
          'r5d.metal',
          'r5dn.large',
          'r5dn.xlarge',
          'r5dn.2xlarge',
          'r5dn.4xlarge',
          'r5dn.8xlarge',
          'r5dn.12xlarge',
          'r5dn.16xlarge',
          'r5dn.24xlarge',
          'r5dn.metal',
          'r5n.large',
          'r5n.xlarge',
          'r5n.2xlarge',
          'r5n.4xlarge',
          'r5n.8xlarge',
          'r5n.12xlarge',
          'r5n.16xlarge',
          'r5n.24xlarge',
          'r5n.metal',
          'r6g.medium',
          'r6g.large',
          'r6g.xlarge',
          'r6g.2xlarge',
          'r6g.4xlarge',
          'r6g.8xlarge',
          'r6g.12xlarge',
          'r6g.16xlarge',
          'r6g.metal',
          'r6gd.medium',
          'r6gd.large',
          'r6gd.xlarge',
          'r6gd.2xlarge',
          'r6gd.4xlarge',
          'r6gd.8xlarge',
          'r6gd.12xlarge',
          'r6gd.16xlarge',
          'r6gd.metal',
          'r6i.large',
          'r6i.xlarge',
          'r6i.2xlarge',
          'r6i.4xlarge',
          'r6i.8xlarge',
          'r6i.12xlarge',
          'r6i.16xlarge',
          'r6i.24xlarge',
          'r6i.32xlarge',
          'r6i.metal',
          't1.micro',
          't2.nano',
          't2.micro',
          't2.small',
          't2.medium',
          't2.large',
          't2.xlarge',
          't2.2xlarge',
          't3.nano',
          't3.micro',
          't3.small',
          't3.medium',
          't3.large',
          't3.xlarge',
          't3.2xlarge',
          't3a.nano',
          't3a.micro',
          't3a.small',
          't3a.medium',
          't3a.large',
          't3a.xlarge',
          't3a.2xlarge',
          't4g.nano',
          't4g.micro',
          't4g.small',
          't4g.medium',
          't4g.large',
          't4g.xlarge',
          't4g.2xlarge',
          'u-6tb1.56xlarge',
          'u-6tb1.112xlarge',
          'u-9tb1.112xlarge',
          'u-12tb1.112xlarge',
          'u-6tb1.metal',
          'u-9tb1.metal',
          'u-12tb1.metal',
          'u-18tb1.metal',
          'u-24tb1.metal',
          'vt1.3xlarge',
          'vt1.6xlarge',
          'vt1.24xlarge',
          'x1.16xlarge',
          'x1.32xlarge',
          'x1e.xlarge',
          'x1e.2xlarge',
          'x1e.4xlarge',
          'x1e.8xlarge',
          'x1e.16xlarge',
          'x1e.32xlarge',
          'x2iezn.2xlarge',
          'x2iezn.4xlarge',
          'x2iezn.6xlarge',
          'x2iezn.8xlarge',
          'x2iezn.12xlarge',
          'x2iezn.metal',
          'x2gd.medium',
          'x2gd.large',
          'x2gd.xlarge',
          'x2gd.2xlarge',
          'x2gd.4xlarge',
          'x2gd.8xlarge',
          'x2gd.12xlarge',
          'x2gd.16xlarge',
          'x2gd.metal',
          'z1d.large',
          'z1d.xlarge',
          'z1d.2xlarge',
          'z1d.3xlarge',
          'z1d.6xlarge',
          'z1d.12xlarge',
          'z1d.metal',
          'x2idn.16xlarge',
          'x2idn.24xlarge',
          'x2idn.32xlarge',
          'x2iedn.xlarge',
          'x2iedn.2xlarge',
          'x2iedn.4xlarge',
          'x2iedn.8xlarge',
          'x2iedn.16xlarge',
          'x2iedn.24xlarge',
          'x2iedn.32xlarge',
          'c6a.large',
          'c6a.xlarge',
          'c6a.2xlarge',
          'c6a.4xlarge',
          'c6a.8xlarge',
          'c6a.12xlarge',
          'c6a.16xlarge',
          'c6a.24xlarge',
          'c6a.32xlarge',
          'c6a.48xlarge',
          'c6a.metal',
          'm6a.metal',
          'i4i.large',
          'i4i.xlarge',
          'i4i.2xlarge',
          'i4i.4xlarge',
          'i4i.8xlarge',
          'i4i.16xlarge',
          'i4i.32xlarge',
          'i4i.metal',
          'x2idn.metal',
          'x2iedn.metal',
          'c7g.medium',
          'c7g.large',
          'c7g.xlarge',
          'c7g.2xlarge',
          'c7g.4xlarge',
          'c7g.8xlarge',
          'c7g.12xlarge',
          'c7g.16xlarge',
          'mac2.metal',
          'c6id.large',
          'c6id.xlarge',
          'c6id.2xlarge',
          'c6id.4xlarge',
          'c6id.8xlarge',
          'c6id.12xlarge',
          'c6id.16xlarge',
          'c6id.24xlarge',
          'c6id.32xlarge',
          'c6id.metal',
          'm6id.large',
          'm6id.xlarge',
          'm6id.2xlarge',
          'm6id.4xlarge',
          'm6id.8xlarge',
          'm6id.12xlarge',
          'm6id.16xlarge',
          'm6id.24xlarge',
          'm6id.32xlarge',
          'm6id.metal',
          'r6id.large',
          'r6id.xlarge',
          'r6id.2xlarge',
          'r6id.4xlarge',
          'r6id.8xlarge',
          'r6id.12xlarge',
          'r6id.16xlarge',
          'r6id.24xlarge',
          'r6id.32xlarge',
          'r6id.metal',
          'r6a.large',
          'r6a.xlarge',
          'r6a.2xlarge',
          'r6a.4xlarge',
          'r6a.8xlarge',
          'r6a.12xlarge',
          'r6a.16xlarge',
          'r6a.24xlarge',
          'r6a.32xlarge',
          'r6a.48xlarge',
          'r6a.metal',
          'p4de.24xlarge',
          'u-3tb1.56xlarge',
          'u-18tb1.112xlarge',
          'u-24tb1.112xlarge',
          'trn1.2xlarge',
          'trn1.32xlarge',
          'hpc6id.32xlarge',
          'c6in.large',
          'c6in.xlarge',
          'c6in.2xlarge',
          'c6in.4xlarge',
          'c6in.8xlarge',
          'c6in.12xlarge',
          'c6in.16xlarge',
          'c6in.24xlarge',
          'c6in.32xlarge',
          'm6in.large',
          'm6in.xlarge',
          'm6in.2xlarge',
          'm6in.4xlarge',
          'm6in.8xlarge',
          'm6in.12xlarge',
          'm6in.16xlarge',
          'm6in.24xlarge',
          'm6in.32xlarge',
          'm6idn.large',
          'm6idn.xlarge',
          'm6idn.2xlarge',
          'm6idn.4xlarge',
          'm6idn.8xlarge',
          'm6idn.12xlarge',
          'm6idn.16xlarge',
          'm6idn.24xlarge',
          'm6idn.32xlarge',
          'r6in.large',
          'r6in.xlarge',
          'r6in.2xlarge',
          'r6in.4xlarge',
          'r6in.8xlarge',
          'r6in.12xlarge',
          'r6in.16xlarge',
          'r6in.24xlarge',
          'r6in.32xlarge',
          'r6idn.large',
          'r6idn.xlarge',
          'r6idn.2xlarge',
          'r6idn.4xlarge',
          'r6idn.8xlarge',
          'r6idn.12xlarge',
          'r6idn.16xlarge',
          'r6idn.24xlarge',
          'r6idn.32xlarge',
          'c7g.metal',
          'm7g.medium',
          'm7g.large',
          'm7g.xlarge',
          'm7g.2xlarge',
          'm7g.4xlarge',
          'm7g.8xlarge',
          'm7g.12xlarge',
          'm7g.16xlarge',
          'm7g.metal',
          'r7g.medium',
          'r7g.large',
          'r7g.xlarge',
          'r7g.2xlarge',
          'r7g.4xlarge',
          'r7g.8xlarge',
          'r7g.12xlarge',
          'r7g.16xlarge',
          'r7g.metal',
          'c6in.metal',
          'm6in.metal',
          'm6idn.metal',
          'r6in.metal',
          'r6idn.metal',
        ])
        .exactOptional(),
      Ipv6AddressCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Ipv6Address: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(InstanceIpv6AddressSchema, z.any())),
        )
        .exactOptional(),
      KernelId: z.string().exactOptional(),
      KeyName: z.string().exactOptional(),
      MaxCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      MinCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Monitoring: z
        .object({
          Enabled: z.intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.',
              }),
          ),
        })
        .meta({ description: 'Describes the monitoring of an instance.' })
        .exactOptional(),
      Placement: z
        .object({
          AvailabilityZone: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                }),
            )
            .exactOptional(),
          Affinity: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                }),
            )
            .exactOptional(),
          GroupName: z
            .intersection(
              PlacementGroupNameSchema,
              z
                .any()
                .meta({
                  description:
                    "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                }),
            )
            .exactOptional(),
          PartitionNumber: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                }),
            )
            .exactOptional(),
          HostId: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                }),
            )
            .exactOptional(),
          Tenancy: z
            .intersection(
              TenancySchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                }),
            )
            .exactOptional(),
          SpreadDomain: z
            .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
            .exactOptional(),
          HostResourceGroupArn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                }),
            )
            .exactOptional(),
          GroupId: z
            .intersection(
              PlacementGroupIdSchema,
              z
                .any()
                .meta({
                  description:
                    "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the placement of an instance.' })
        .exactOptional(),
      RamdiskId: z.string().exactOptional(),
      SecurityGroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupIdSchema, z.any())),
        )
        .exactOptional(),
      SecurityGroup: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SecurityGroupNameSchema, z.any())),
        )
        .exactOptional(),
      SubnetId: z.string().exactOptional(),
      UserData: z.string().exactOptional(),
      AdditionalInfo: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DisableApiTermination: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      EbsOptimized: z.stringbool().exactOptional(),
      IamInstanceProfile: z
        .object({
          Arn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
            )
            .exactOptional(),
          Name: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The name of the instance profile.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes an IAM instance profile.' })
        .exactOptional(),
      InstanceInitiatedShutdownBehavior: z.enum(['stop', 'terminate']).exactOptional(),
      NetworkInterface: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(InstanceNetworkInterfaceSpecificationSchema, z.any())),
        )
        .exactOptional(),
      PrivateIpAddress: z.string().exactOptional(),
      ElasticGpuSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ElasticGpuSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ElasticInferenceAccelerator: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ElasticInferenceAcceleratorSchema, z.any())),
        )
        .exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      LaunchTemplate: z
        .object({
          LaunchTemplateId: z
            .intersection(
              LaunchTemplateIdSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The ID of the launch template.</p> <p>You must specify the <code>LaunchTemplateId</code> or the <code>LaunchTemplateName</code>, but not both.</p>',
                }),
            )
            .exactOptional(),
          LaunchTemplateName: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The name of the launch template.</p> <p>You must specify the <code>LaunchTemplateName</code> or the <code>LaunchTemplateId</code>, but not both.</p>',
                }),
            )
            .exactOptional(),
          Version: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The launch template version number, <code>$Latest</code>, or <code>$Default</code>.</p> <p>If the value is <code>$Latest</code>, Amazon EC2 uses the latest version of the launch template.</p> <p>If the value is <code>$Default</code>, Amazon EC2 uses the default version of the launch template.</p> <p>Default: The default version of the launch template.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The launch template to use. You must specify either the launch template ID or launch template name in the request, but not both.',
        })
        .exactOptional(),
      InstanceMarketOptions: z
        .object({
          MarketType: z
            .intersection(MarketTypeSchema, z.any().meta({ description: 'The market type.' }))
            .exactOptional(),
          SpotOptions: z
            .intersection(
              SpotMarketOptionsSchema,
              z.any().meta({ description: 'The options for Spot Instances.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the market (purchasing) option for the instances.' })
        .exactOptional(),
      CreditSpecification: z
        .object({
          CpuCredits: z.intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The credit option for CPU usage of a T instance.</p> <p>Valid values: <code>standard</code> | <code>unlimited</code> </p>',
              }),
          ),
        })
        .meta({ description: 'The credit option for CPU usage of a T instance.' })
        .exactOptional(),
      CpuOptions: z
        .object({
          CoreCount: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'The number of CPU cores for the instance.' }),
            )
            .exactOptional(),
          ThreadsPerCore: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    'The number of threads per CPU core. To disable multithreading for the instance, specify a value of <code>1</code>. Otherwise, specify the default value of <code>2</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The CPU options for the instance. Both the core count and threads per core must be specified in the request.',
        })
        .exactOptional(),
      CapacityReservationSpecification: z
        .object({
          CapacityReservationPreference: z
            .intersection(
              CapacityReservationPreferenceSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
                }),
            )
            .exactOptional(),
          CapacityReservationTarget: z
            .intersection(
              CapacityReservationTargetSchema,
              z
                .any()
                .meta({
                  description:
                    'Information about the target Capacity Reservation or Capacity Reservation group.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
        })
        .exactOptional(),
      HibernationOptions: z
        .object({
          Configured: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>If you set this parameter to <code>true</code>, your instance is enabled for hibernation.</p> <p>Default: <code>false</code> </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Indicates whether your instance is configured for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#hibernating-prerequisites">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon EC2 User Guide</i>.',
        })
        .exactOptional(),
      LicenseSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LicenseConfigurationRequestSchema, z.any())),
        )
        .exactOptional(),
      MetadataOptions: z
        .object({
          HttpTokens: z
            .intersection(
              HttpTokensStateSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>IMDSv2 uses token-backed sessions. Set the use of HTTP tokens to <code>optional</code> (in other words, set the use of IMDSv2 to <code>optional</code>) or <code>required</code> (in other words, set the use of IMDSv2 to <code>required</code>).</p> <ul> <li> <p> <code>optional</code> - When IMDSv2 is optional, you can choose to retrieve instance metadata with or without a session token in your request. If you retrieve the IAM role credentials without a token, the IMDSv1 role credentials are returned. If you retrieve the IAM role credentials using a valid session token, the IMDSv2 role credentials are returned.</p> </li> <li> <p> <code>required</code> - When IMDSv2 is required, you must send a session token with any instance metadata retrieval requests. In this state, retrieving the IAM role credentials always returns IMDSv2 credentials; IMDSv1 credentials are not available.</p> </li> </ul> <p>Default: <code>optional</code> </p>',
                }),
            )
            .exactOptional(),
          HttpPutResponseHopLimit: z
            .intersection(
              IntegerSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The desired HTTP PUT response hop limit for instance metadata requests. The larger the number, the further instance metadata requests can travel.</p> <p>Default: 1</p> <p>Possible values: Integers from 1 to 64</p>',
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
                    '<p>Enables or disables the HTTP metadata endpoint on your instances.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p> <p>Default: <code>enabled</code> </p>',
                }),
            )
            .exactOptional(),
          HttpProtocolIpv6: z
            .intersection(
              InstanceMetadataProtocolStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Enables or disables the IPv6 endpoint for the instance metadata service.',
                }),
            )
            .exactOptional(),
          InstanceMetadataTags: z
            .intersection(
              InstanceMetadataTagsStateSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>Set to <code>enabled</code> to allow access to instance tags from the instance metadata. Set to <code>disabled</code> to turn off access to instance tags from the instance metadata. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS">Work with instance tags using the instance metadata</a>.</p> <p>Default: <code>disabled</code> </p>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The metadata options for the instance.' })
        .exactOptional(),
      EnclaveOptions: z
        .object({
          Enabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'To enable the instance for Amazon Web Services Nitro Enclaves, set this parameter to <code>true</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.',
        })
        .exactOptional(),
      PrivateDnsNameOptions: z
        .object({
          HostnameType: z
            .intersection(
              HostnameTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The type of hostname for EC2 instances. For IPv4 only subnets, an instance DNS name must be based on the instance IPv4 address. For IPv6 only subnets, an instance DNS name must be based on the instance ID. For dual-stack subnets, you can specify whether DNS names use the instance IPv4 address or the instance ID.',
                }),
            )
            .exactOptional(),
          EnableResourceNameDnsARecord: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether to respond to DNS queries for instance hostnames with DNS A records.',
                }),
            )
            .exactOptional(),
          EnableResourceNameDnsAAAARecord: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the options for instance hostnames.' })
        .exactOptional(),
      MaintenanceOptions: z
        .object({
          AutoRecovery: z
            .intersection(
              InstanceAutoRecoveryStateSchema,
              z
                .any()
                .meta({
                  description:
                    'Disables the automatic recovery behavior of your instance or sets it to default. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The maintenance options for the instance.' })
        .exactOptional(),
      DisableApiStop: z.stringbool().exactOptional(),
      Action: z.literal('RunInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRunInstances = os
  .route({
    method: 'POST',
    path: '/#Action=RunInstances',
    description:
      '<p>Launches the specified number of instances using an AMI for which you have permissions.</p> <p>You can specify a number of options, or leave the default options. The following rules apply:</p> <ul> <li> <p>[EC2-VPC] If you don\'t specify a subnet ID, we choose a default subnet from your default VPC for you. If you don\'t have a default VPC, you must specify a subnet ID in the request.</p> </li> <li> <p>[EC2-Classic] If don\'t specify an Availability Zone, we choose one for you.</p> </li> <li> <p>Some instance types must be launched into a VPC. If you do not have a default VPC, or if you do not specify a subnet ID, the request fails. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-vpc.html#vpc-only-instance-types">Instance types available only in a VPC</a>.</p> </li> <li> <p>[EC2-VPC] All instances have a network interface with a primary private IPv4 address. If you don\'t specify this address, we choose one from the IPv4 range of your subnet.</p> </li> <li> <p>Not all instance types support IPv6 addresses. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a>.</p> </li> <li> <p>If you don\'t specify a security group ID, we use the default security group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Security groups</a>.</p> </li> <li> <p>If any of the AMIs have a product code attached for which the user has not subscribed, the request fails.</p> </li> </ul> <p>You can create a <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">launch template</a>, which is a resource that contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify the launch template instead of specifying the launch parameters.</p> <p>To ensure faster instance launches, break up large requests into smaller batches. For example, create five separate launch requests for 100 instances each instead of one launch request for 500 instances.</p> <p>An instance is ready for you to use when it\'s in the <code>running</code> state. You can check the state of your instance using <a>DescribeInstances</a>. You can tag instances and EBS volumes during launch, after launch, or both. For more information, see <a>CreateTags</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a>.</p> <p>Linux instances have access to the public key of the key pair at boot. You can use this key to provide secure access to the instance. Amazon EC2 public images use this feature to provide secure access without passwords. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Key pairs</a>.</p> <p>For troubleshooting, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_InstanceStraightToTerminated.html">What to do if an instance immediately terminates</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html">Troubleshooting connecting to your instance</a>.</p> <note> <p>We are retiring EC2-Classic. We recommend that you migrate from EC2-Classic to a VPC. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RunInstances'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
