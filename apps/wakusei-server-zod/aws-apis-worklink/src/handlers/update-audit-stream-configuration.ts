import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      AuditStreamArn: z
        .string()
        .regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
        .meta({
          description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
