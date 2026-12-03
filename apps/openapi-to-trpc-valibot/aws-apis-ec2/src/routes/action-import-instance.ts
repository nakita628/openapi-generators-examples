import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const ActionImportInstanceRouter = t.router({
  getActionImportInstance: t.procedure
    .input(
      v.object({
        Description: v.optional(v.string()),
        DiskImage: v.optional(v.array(DiskImageSchema)),
        DryRun: v.optional(v.boolean()),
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
                    v.description(
                      '[EC2-VPC] The ID of the subnet in which to launch the instance.',
                    ),
                  ),
                ]),
                UserData: v.intersect([
                  UserDataSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Base64-encoded user data to make available to the instance.',
                    ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportInstance: t.procedure
    .input(v.object({ Action: v.literal('ImportInstance'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
