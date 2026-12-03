import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
} from '../components'

export const postUpdateCompanyNetworkConfiguration = os
  .route({
    method: 'POST',
    path: '/updateCompanyNetworkConfiguration',
    description: 'Updates the company network configuration for the fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      VpcId: type('string')
        .and(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe('The VPC with connectivity to associated websites.'),
      SubnetIds: type(SubnetIdSchema)
        .array()
        .describe(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      SecurityGroupIds: type(type(SecurityGroupIdSchema).array())
        .and(type('unknown[] <= 5'))
        .describe('The security groups associated with access to the provided subnets.'),
    }),
  )
  .output(UpdateCompanyNetworkConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
