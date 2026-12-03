import { os } from '@orpc/server'
import {
  UpdateAvailabilityConfigurationRequestSchema,
  UpdateAvailabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceUpdateAvailabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration',
    description:
      'Updates an existing <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    successDescription: 'Success',
  })
  .input(UpdateAvailabilityConfigurationRequestSchema)
  .output(UpdateAvailabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
