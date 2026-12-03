import { os } from '@orpc/server'
import {
  CreateAvailabilityConfigurationRequestSchema,
  CreateAvailabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceCreateAvailabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration',
    description:
      'Creates an <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    successDescription: 'Success',
  })
  .input(CreateAvailabilityConfigurationRequestSchema)
  .output(CreateAvailabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
