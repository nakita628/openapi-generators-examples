import { os } from '@orpc/server'
import {
  ListResourceInventoryRequestSchema,
  ListResourceInventoryResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListResourceInventory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
    description: 'Lists resources managed using Systems Manager inventory.',
    successDescription: 'Success',
  })
  .input(ListResourceInventoryRequestSchema)
  .output(ListResourceInventoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
