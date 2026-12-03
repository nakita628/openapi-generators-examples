import { os } from '@orpc/server'
import { DeleteFHIRDatastoreRequestSchema, DeleteFHIRDatastoreResponseSchema } from '../components'

export const postXAmzTargetHealthLakeDeleteFHIRDatastore = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.DeleteFHIRDatastore',
    description: 'Deletes a Data Store. ',
    successDescription: 'Success',
  })
  .input(DeleteFHIRDatastoreRequestSchema)
  .output(DeleteFHIRDatastoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
