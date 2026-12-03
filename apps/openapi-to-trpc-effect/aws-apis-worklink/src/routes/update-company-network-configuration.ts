import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateCompanyNetworkConfigurationRouter = t.router({
  postUpdateCompanyNetworkConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
          VpcId: Schema.String.check(Schema.isPattern(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)).annotate(
            { description: 'The VPC with connectivity to associated websites.' },
          ),
          SubnetIds: Schema.Array(SubnetIdSchema).annotate({
            description:
              'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
          }),
          SecurityGroupIds: Schema.Array(SecurityGroupIdSchema)
            .check(Schema.isMaxLength(5))
            .annotate({
              description: 'The security groups associated with access to the provided subnets.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCompanyNetworkConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
