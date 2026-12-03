import { os } from '@orpc/server'
import {
  PutCapacityAssignmentConfigurationInputSchema,
  PutCapacityAssignmentConfigurationOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaPutCapacityAssignmentConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
    description:
      'Puts a new capacity assignment configuration for a specified capacity reservation. If a capacity assignment configuration already exists for the capacity reservation, replaces the existing capacity assignment configuration.',
    successDescription: 'Success',
  })
  .input(PutCapacityAssignmentConfigurationInputSchema)
  .output(PutCapacityAssignmentConfigurationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
