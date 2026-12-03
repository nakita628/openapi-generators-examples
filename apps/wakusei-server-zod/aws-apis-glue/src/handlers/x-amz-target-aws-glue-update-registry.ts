import { os } from '@orpc/server'
import { UpdateRegistryInputSchema, UpdateRegistryResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateRegistry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateRegistry',
    description:
      'Updates an existing registry which is used to hold a collection of schemas. The updated properties relate to the registry, and do not modify any of the schemas within the registry. ',
    successDescription: 'Success',
  })
  .input(UpdateRegistryInputSchema)
  .output(UpdateRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
