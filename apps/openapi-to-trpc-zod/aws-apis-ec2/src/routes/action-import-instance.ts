import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Description: z.string().exactOptional(),
        DiskImage: z.array(DiskImageSchema).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        LaunchSpecification: z
          .object({
            AdditionalInfo: z
              .intersection(StringSchema, z.any().meta({ description: 'Reserved.' }))
              .exactOptional(),
            Architecture: z
              .intersection(
                ArchitectureValuesSchema,
                z.any().meta({ description: 'The architecture of the instance.' }),
              )
              .exactOptional(),
            GroupIds: z
              .intersection(
                SecurityGroupIdStringListSchema,
                z.any().meta({ description: 'The security group IDs.' }),
              )
              .exactOptional(),
            GroupNames: z
              .intersection(
                SecurityGroupStringListSchema,
                z.any().meta({ description: 'The security group names.' }),
              )
              .exactOptional(),
            InstanceInitiatedShutdownBehavior: z
              .intersection(
                ShutdownBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
                  }),
              )
              .exactOptional(),
            InstanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
                  }),
              )
              .exactOptional(),
            Monitoring: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Indicates whether monitoring is enabled.' }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                PlacementSchema,
                z.any().meta({ description: 'The placement information for the instance.' }),
              )
              .exactOptional(),
            PrivateIpAddress: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '[EC2-VPC] An available IP address from the IP address range of the subnet.',
                  }),
              )
              .exactOptional(),
            SubnetId: z
              .intersection(
                SubnetIdSchema,
                z
                  .any()
                  .meta({
                    description: '[EC2-VPC] The ID of the subnet in which to launch the instance.',
                  }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                UserDataSchema,
                z
                  .any()
                  .meta({
                    description: 'The Base64-encoded user data to make available to the instance.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the launch specification for VM import.' })
          .exactOptional(),
        Platform: z.literal('Windows'),
        Action: z.literal('ImportInstance'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportInstance: t.procedure
    .input(z.object({ Action: z.literal('ImportInstance'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
