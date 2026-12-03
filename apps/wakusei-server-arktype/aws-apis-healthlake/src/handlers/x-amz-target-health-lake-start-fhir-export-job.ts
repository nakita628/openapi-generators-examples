import { os } from '@orpc/server'
import { StartFHIRExportJobRequestSchema, StartFHIRExportJobResponseSchema } from '../components'

export const postXAmzTargetHealthLakeStartFHIRExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.StartFHIRExportJob',
    description: 'Begins a FHIR export job.',
    successDescription: 'Success',
  })
  .input(StartFHIRExportJobRequestSchema)
  .output(StartFHIRExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
