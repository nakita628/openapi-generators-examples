import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(DescribeCompanyNetworkConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
