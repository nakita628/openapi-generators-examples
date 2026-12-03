import { os } from '@orpc/server'
import { StartFHIRImportJobRequestSchema, StartFHIRImportJobResponseSchema } from '../components'

export const postXAmzTargetHealthLakeStartFHIRImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.StartFHIRImportJob',
    description: 'Begins a FHIR Import job.',
    successDescription: 'Success',
  })
  .input(StartFHIRImportJobRequestSchema)
  .output(StartFHIRImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
