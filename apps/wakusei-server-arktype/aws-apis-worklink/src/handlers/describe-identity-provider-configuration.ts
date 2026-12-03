import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeIdentityProviderConfigurationResponseSchema } from '../components'

export const postDescribeIdentityProviderConfiguration = os
  .route({
    method: 'POST',
    path: '/describeIdentityProviderConfiguration',
    description: 'Describes the identity provider configuration of the specified fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(DescribeIdentityProviderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
