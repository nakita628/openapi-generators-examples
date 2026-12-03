import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeAuditStreamConfigurationResponseSchema } from '../components'

export const postDescribeAuditStreamConfiguration = os
  .route({
    method: 'POST',
    path: '/describeAuditStreamConfiguration',
    description:
      'Describes the configuration for delivering audit streams to the customer account.',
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
  .output(DescribeAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
