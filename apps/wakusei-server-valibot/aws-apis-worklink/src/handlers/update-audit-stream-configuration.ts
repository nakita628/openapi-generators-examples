import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      AuditStreamArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)),
          v.description(
            'The ARN of the Amazon Kinesis data stream that receives the audit events.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
