import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(DescribeAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
