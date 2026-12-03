import { os } from '@orpc/server'
import { CreateFHIRDatastoreRequestSchema, CreateFHIRDatastoreResponseSchema } from '../components'

export const postXAmzTargetHealthLakeCreateFHIRDatastore = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.CreateFHIRDatastore',
    description: 'Creates a Data Store that can ingest and export FHIR formatted data.',
    successDescription: 'Success',
  })
  .input(CreateFHIRDatastoreRequestSchema)
  .output(CreateFHIRDatastoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
