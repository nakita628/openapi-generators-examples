import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateAuditStreamConfigurationResponseSchema } from '../components'

export const postUpdateAuditStreamConfiguration = os
  .route({
    method: 'POST',
    path: '/updateAuditStreamConfiguration',
    description: 'Updates the audit stream configuration for the fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'AuditStreamArn?': type('string')
        .and(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
        .describe('The ARN of the Amazon Kinesis data stream that receives the audit events.'),
    }),
  )
  .output(UpdateAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
