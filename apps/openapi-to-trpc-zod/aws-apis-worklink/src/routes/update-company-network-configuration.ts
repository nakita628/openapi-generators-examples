import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateCompanyNetworkConfigurationRouter = t.router({
  postUpdateCompanyNetworkConfiguration: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        VpcId: z
          .string()
          .regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
          .meta({ description: 'The VPC with connectivity to associated websites.' }),
        SubnetIds: z
          .array(SubnetIdSchema)
          .meta({
            description:
              'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
          }),
        SecurityGroupIds: z
          .array(SecurityGroupIdSchema)
          .max(5)
          .meta({
            description: 'The security groups associated with access to the provided subnets.',
          }),
      }),
    )
    .output(UpdateCompanyNetworkConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
