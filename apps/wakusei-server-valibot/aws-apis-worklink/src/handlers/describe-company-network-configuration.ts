import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
    }),
  )
  .output(DescribeCompanyNetworkConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
