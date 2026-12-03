import { os } from '@orpc/server'
import {
  DescribeFHIRImportJobRequestSchema,
  DescribeFHIRImportJobResponseSchema,
} from '../components'

export const postXAmzTargetHealthLakeDescribeFHIRImportJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.DescribeFHIRImportJob',
    description:
      'Displays the properties of a FHIR import job, including the ID, ARN, name, and the status of the job. ',
    successDescription: 'Success',
  })
  .input(DescribeFHIRImportJobRequestSchema)
  .output(DescribeFHIRImportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
