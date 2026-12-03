import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ArchitectureValuesSchema,
  BooleanSchema,
  DiskImageSchema,
  InstanceTypeSchema,
  PlacementSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  ShutdownBehaviorSchema,
  StringSchema,
  SubnetIdSchema,
  UserDataSchema,
} from '../components'

export const getActionImportInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ImportInstance',
    description:
      '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'Description?': type('string'),
      'DiskImage?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DiskImageSchema).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'LaunchSpecification?': type({
        'AdditionalInfo?': type(StringSchema).and(type('unknown').describe('Reserved.')),
        'Architecture?': type(ArchitectureValuesSchema).and(
          type('unknown').describe('The architecture of the instance.'),
        ),
        'GroupIds?': type(SecurityGroupIdStringListSchema).and(
          type('unknown').describe('The security group IDs.'),
        ),
        'GroupNames?': type(SecurityGroupStringListSchema).and(
          type('unknown').describe('The security group names.'),
        ),
        'InstanceInitiatedShutdownBehavior?': type(ShutdownBehaviorSchema).and(
          type('unknown').describe(
            'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
          ),
        ),
        'InstanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
          ),
        ),
        'Monitoring?': type(BooleanSchema).and(
          type('unknown').describe('Indicates whether monitoring is enabled.'),
        ),
        'Placement?': type(PlacementSchema).and(
          type('unknown').describe('The placement information for the instance.'),
        ),
        'PrivateIpAddress?': type(StringSchema).and(
          type('unknown').describe(
            '[EC2-VPC] An available IP address from the IP address range of the subnet.',
          ),
        ),
        'SubnetId?': type(SubnetIdSchema).and(
          type('unknown').describe(
            '[EC2-VPC] The ID of the subnet in which to launch the instance.',
          ),
        ),
        'UserData?': type(UserDataSchema).and(
          type('unknown').describe(
            'The Base64-encoded user data to make available to the instance.',
          ),
        ),
      }).describe('Describes the launch specification for VM import.'),
      Platform: type("'Windows'"),
      Action: type("'ImportInstance'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ImportInstance',
    description:
      '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ImportInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
