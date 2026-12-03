import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(DescribeIdentityProviderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
