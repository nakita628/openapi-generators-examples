import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CreditSpecificationRequestSchema,
  ElasticGpuSpecificationListSchema,
  ImageIdSchema,
  InstanceRequirementsRequestSchema,
  InstanceTypeSchema,
  KernelIdSchema,
  KeyPairNameSchema,
  LaunchTemplateBlockDeviceMappingRequestListSchema,
  LaunchTemplateCapacityReservationSpecificationRequestSchema,
  LaunchTemplateCpuOptionsRequestSchema,
  LaunchTemplateElasticInferenceAcceleratorListSchema,
  LaunchTemplateEnclaveOptionsRequestSchema,
  LaunchTemplateHibernationOptionsRequestSchema,
  LaunchTemplateIamInstanceProfileSpecificationRequestSchema,
  LaunchTemplateInstanceMaintenanceOptionsRequestSchema,
  LaunchTemplateInstanceMarketOptionsRequestSchema,
  LaunchTemplateInstanceMetadataOptionsRequestSchema,
  LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema,
  LaunchTemplateLicenseSpecificationListRequestSchema,
  LaunchTemplatePlacementRequestSchema,
  LaunchTemplatePrivateDnsNameOptionsRequestSchema,
  LaunchTemplateTagSpecificationRequestListSchema,
  LaunchTemplatesMonitoringRequestSchema,
  RamdiskIdSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateLaunchTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLaunchTemplate',
    description:
      '<p>Creates a launch template.</p> <p>A launch template contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify a launch template instead of providing the launch parameters in the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you want to clone an existing launch template as the basis for creating a new launch template, you can use the Amazon EC2 console. The API, SDKs, and CLI do not support cloning a template. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template-from-existing-launch-template">Create a launch template from an existing launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      LaunchTemplateName: type('string')
        .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'VersionDescription?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      LaunchTemplateData: type({
        'KernelId?': type(KernelIdSchema).and(
          type('unknown').describe(
            '<p>The ID of the kernel.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
          ),
        ),
        'EbsOptimized?': type(BooleanSchema).and(
          type('unknown').describe(
            "Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal Amazon EBS I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS-optimized instance.",
          ),
        ),
        'IamInstanceProfile?': type(LaunchTemplateIamInstanceProfileSpecificationRequestSchema).and(
          type('unknown').describe(
            'The name or Amazon Resource Name (ARN) of an IAM instance profile.',
          ),
        ),
        'BlockDeviceMappings?': type(LaunchTemplateBlockDeviceMappingRequestListSchema).and(
          type('unknown').describe('The block device mapping.'),
        ),
        'NetworkInterfaces?': type(
          LaunchTemplateInstanceNetworkInterfaceSpecificationRequestListSchema,
        ).and(
          type('unknown').describe(
            'One or more network interfaces. If you specify a network interface, you must specify any security groups and subnets as part of the network interface.',
          ),
        ),
        'ImageId?': type(ImageIdSchema).and(
          type('unknown').describe(
            '<p>The ID of the AMI. Alternatively, you can specify a Systems Manager parameter, which will resolve to an AMI ID on launch.</p> <p>Valid formats:</p> <ul> <li> <p> <code>ami-17characters00000</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:version-number</code> </p> </li> <li> <p> <code>resolve:ssm:parameter-name:label</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/finding-an-ami.html#using-systems-manager-parameter-to-find-AMI">Use a Systems Manager parameter to find an AMI</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
          ),
        ),
        'InstanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe(
            '<p>The instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you specify <code>InstanceType</code>, you can\'t specify <code>InstanceRequirements</code>.</p>',
          ),
        ),
        'KeyName?': type(KeyPairNameSchema).and(
          type('unknown').describe(
            '<p>The name of the key pair. You can create a key pair using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html">CreateKeyPair</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportKeyPair.html">ImportKeyPair</a>.</p> <important> <p>If you do not specify a key pair, you can\'t connect to the instance unless you choose an AMI that is configured to allow users another way to log in.</p> </important>',
          ),
        ),
        'Monitoring?': type(LaunchTemplatesMonitoringRequestSchema).and(
          type('unknown').describe('The monitoring for the instance.'),
        ),
        'Placement?': type(LaunchTemplatePlacementRequestSchema).and(
          type('unknown').describe('The placement for the instance.'),
        ),
        'RamDiskId?': type(RamdiskIdSchema).and(
          type('unknown').describe(
            '<p>The ID of the RAM disk.</p> <important> <p>We recommend that you use PV-GRUB instead of kernels and RAM disks. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/UserProvidedkernels.html">User provided kernels</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> </important>',
          ),
        ),
        'DisableApiTermination?': type(BooleanSchema).and(
          type('unknown').describe(
            'If you set this parameter to <code>true</code>, you can\'t terminate the instance using the Amazon EC2 console, CLI, or API; otherwise, you can. To change this attribute after launch, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyInstanceAttribute.html">ModifyInstanceAttribute</a>. Alternatively, if you set <code>InstanceInitiatedShutdownBehavior</code> to <code>terminate</code>, you can terminate the instance by running the shutdown command from the instance.',
          ),
        ),
        'InstanceInitiatedShutdownBehavior?': type(ShutdownBehaviorSchema).and(
          type('unknown').describe(
            '<p>Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).</p> <p>Default: <code>stop</code> </p>',
          ),
        ),
        'UserData?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The user data to make available to the instance. You must provide base64-encoded text. User data is limited to 16 KB. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html">Run commands on your Linux instance at launch</a> (Linux) or <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/instancedata-add-user-data.html">Work with instance user data</a> (Windows) in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you are creating the launch template for use with Batch, the user data must be provided in the <a href="https://cloudinit.readthedocs.io/en/latest/topics/format.html#mime-multi-part-archive"> MIME multi-part archive format</a>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/launch-templates.html">Amazon EC2 user data in launch templates</a> in the <i>Batch User Guide</i>.</p>',
          ),
        ),
        'TagSpecifications?': type(LaunchTemplateTagSpecificationRequestListSchema).and(
          type('unknown').describe(
            '<p>The tags to apply to the resources that are created during instance launch.</p> <p>You can specify tags for the following resources only:</p> <ul> <li> <p>Instances</p> </li> <li> <p>Volumes</p> </li> <li> <p>Elastic graphics</p> </li> <li> <p>Spot Instance requests</p> </li> <li> <p>Network interfaces</p> </li> </ul> <p>To tag a resource after it has been created, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateTags.html">CreateTags</a>.</p> <note> <p>To tag the launch template itself, you must use the <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">TagSpecification</a> parameter.</p> </note>',
          ),
        ),
        'ElasticGpuSpecifications?': type(ElasticGpuSpecificationListSchema).and(
          type('unknown').describe('An elastic GPU to associate with the instance.'),
        ),
        'ElasticInferenceAccelerators?': type(
          LaunchTemplateElasticInferenceAcceleratorListSchema,
        ).and(type('unknown').describe(' The elastic inference accelerator for the instance. ')),
        'SecurityGroupIds?': type(SecurityGroupIdStringListSchema).and(
          type('unknown').describe(
            'One or more security group IDs. You can create a security group using <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateSecurityGroup.html">CreateSecurityGroup</a>. You cannot specify both a security group ID and security name in the same request.',
          ),
        ),
        'SecurityGroups?': type(SecurityGroupStringListSchema).and(
          type('unknown').describe(
            'One or more security group names. For a nondefault VPC, you must use security group IDs instead. You cannot specify both a security group ID and security name in the same request.',
          ),
        ),
        'InstanceMarketOptions?': type(LaunchTemplateInstanceMarketOptionsRequestSchema).and(
          type('unknown').describe('The market (purchasing) option for the instances.'),
        ),
        'CreditSpecification?': type(CreditSpecificationRequestSchema).and(
          type('unknown').describe(
            'The credit option for CPU usage of the instance. Valid only for T instances.',
          ),
        ),
        'CpuOptions?': type(LaunchTemplateCpuOptionsRequestSchema).and(
          type('unknown').describe(
            'The CPU options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-optimize-cpu.html">Optimizing CPU Options</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
          ),
        ),
        'CapacityReservationSpecification?': type(
          LaunchTemplateCapacityReservationSpecificationRequestSchema,
        ).and(
          type('unknown').describe(
            "The Capacity Reservation targeting option. If you do not specify this parameter, the instance's Capacity Reservation preference defaults to <code>open</code>, which enables it to run in any open Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).",
          ),
        ),
        'LicenseSpecifications?': type(LaunchTemplateLicenseSpecificationListRequestSchema).and(
          type('unknown').describe('The license configurations.'),
        ),
        'HibernationOptions?': type(LaunchTemplateHibernationOptionsRequestSchema).and(
          type('unknown').describe(
            'Indicates whether an instance is enabled for hibernation. This parameter is valid only if the instance meets the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html">hibernation prerequisites</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html">Hibernate your instance</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
          ),
        ),
        'MetadataOptions?': type(LaunchTemplateInstanceMetadataOptionsRequestSchema).and(
          type('unknown').describe(
            'The metadata options for the instance. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
          ),
        ),
        'EnclaveOptions?': type(LaunchTemplateEnclaveOptionsRequestSchema).and(
          type('unknown').describe(
            '<p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves. For more information, see <a href="https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html"> What is Amazon Web Services Nitro Enclaves?</a> in the <i>Amazon Web Services Nitro Enclaves User Guide</i>.</p> <p>You can\'t enable Amazon Web Services Nitro Enclaves and hibernation on the same instance.</p>',
          ),
        ),
        'InstanceRequirements?': type(InstanceRequirementsRequestSchema).and(
          type('unknown').describe(
            "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p>",
          ),
        ),
        'PrivateDnsNameOptions?': type(LaunchTemplatePrivateDnsNameOptionsRequestSchema).and(
          type('unknown').describe(
            'The options for the instance hostname. The default values are inherited from the subnet.',
          ),
        ),
        'MaintenanceOptions?': type(LaunchTemplateInstanceMaintenanceOptionsRequestSchema).and(
          type('unknown').describe('The maintenance options for the instance.'),
        ),
        'DisableApiStop?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether to enable the instance for stop protection. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html#Using_StopProtection">Stop protection</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
          ),
        ),
      }).describe(
        '<p>The information to include in the launch template.</p> <note> <p>You must specify at least one parameter for the launch template data.</p> </note>',
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'CreateLaunchTemplate'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLaunchTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLaunchTemplate',
    description:
      '<p>Creates a launch template.</p> <p>A launch template contains the parameters to launch an instance. When you launch an instance using <a>RunInstances</a>, you can specify a launch template instead of providing the launch parameters in the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html">Launch an instance from a launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>If you want to clone an existing launch template as the basis for creating a new launch template, you can use the Amazon EC2 console. The API, SDKs, and CLI do not support cloning a template. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html#create-launch-template-from-existing-launch-template">Create a launch template from an existing launch template</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateLaunchTemplate'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
