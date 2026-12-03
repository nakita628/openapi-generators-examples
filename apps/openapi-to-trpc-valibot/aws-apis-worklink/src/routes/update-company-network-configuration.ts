import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateCompanyNetworkConfigurationRouter = t.router({
  postUpdateCompanyNetworkConfiguration: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        VpcId: v.pipe(
          v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)),
          v.description('The VPC with connectivity to associated websites.'),
        ),
        SubnetIds: v.pipe(
          v.array(SubnetIdSchema),
          v.description(
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
          ),
        ),
        SecurityGroupIds: v.pipe(
          v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
          v.description('The security groups associated with access to the provided subnets.'),
        ),
      }),
    )
    .output(UpdateCompanyNetworkConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
