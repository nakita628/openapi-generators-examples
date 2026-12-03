import { os } from '@orpc/server'
import {
  AssociateConfigurationItemsToApplicationRequestSchema,
  AssociateConfigurationItemsToApplicationResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    description: 'Associates one or more configuration items with an application.',
    successDescription: 'Success',
  })
  .input(AssociateConfigurationItemsToApplicationRequestSchema)
  .output(AssociateConfigurationItemsToApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
