import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Description: v.optional(v.string()),
      DiskImage: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DiskImageSchema),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      LaunchSpecification: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AdditionalInfo: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('Reserved.')),
              ]),
              Architecture: v.intersect([
                ArchitectureValuesSchema,
                v.pipe(v.any(), v.description('The architecture of the instance.')),
              ]),
              GroupIds: v.intersect([
                SecurityGroupIdStringListSchema,
                v.pipe(v.any(), v.description('The security group IDs.')),
              ]),
              GroupNames: v.intersect([
                SecurityGroupStringListSchema,
                v.pipe(v.any(), v.description('The security group names.')),
              ]),
              InstanceInitiatedShutdownBehavior: v.intersect([
                ShutdownBehaviorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
                  ),
                ),
              ]),
              InstanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
                  ),
                ),
              ]),
              Monitoring: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Indicates whether monitoring is enabled.')),
              ]),
              Placement: v.intersect([
                PlacementSchema,
                v.pipe(v.any(), v.description('The placement information for the instance.')),
              ]),
              PrivateIpAddress: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '[EC2-VPC] An available IP address from the IP address range of the subnet.',
                  ),
                ),
              ]),
              SubnetId: v.intersect([
                SubnetIdSchema,
                v.pipe(
                  v.any(),
                  v.description('[EC2-VPC] The ID of the subnet in which to launch the instance.'),
                ),
              ]),
              UserData: v.intersect([
                UserDataSchema,
                v.pipe(
                  v.any(),
                  v.description('The Base64-encoded user data to make available to the instance.'),
                ),
              ]),
            }),
          ),
          v.description('Describes the launch specification for VM import.'),
        ),
      ),
      Platform: v.literal('Windows'),
      Action: v.literal('ImportInstance'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ImportInstance'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
