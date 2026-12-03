import { os } from '@orpc/server'
import {
  GetCapacityAssignmentConfigurationInputSchema,
  GetCapacityAssignmentConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaGetCapacityAssignmentConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
    description:
      'Gets the capacity assignment configuration for a capacity reservation, if one exists.',
    successDescription: 'Success',
  })
  .input(GetCapacityAssignmentConfigurationInputSchema)
  .output(GetCapacityAssignmentConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
