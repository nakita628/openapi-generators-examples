import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(DescribeIdentityProviderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
