import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
    }),
  )
  .output(DescribeAuditStreamConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
