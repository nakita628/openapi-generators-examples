import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeCompanyNetworkConfigurationResponseSchema } from '../components'

export const postDescribeCompanyNetworkConfiguration = os
  .route({
    method: 'POST',
    path: '/describeCompanyNetworkConfiguration',
    description:
      'Describes the networking configuration to access the internal websites associated with the specified fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(DescribeCompanyNetworkConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
