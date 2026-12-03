import { os } from '@orpc/server'
import {
  DescribeFHIRExportJobRequestSchema,
  DescribeFHIRExportJobResponseSchema,
} from '../components'

export const postXAmzTargetHealthLakeDescribeFHIRExportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.DescribeFHIRExportJob',
    description:
      'Displays the properties of a FHIR export job, including the ID, ARN, name, and the status of the job.',
    successDescription: 'Success',
  })
  .input(DescribeFHIRExportJobRequestSchema)
  .output(DescribeFHIRExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
