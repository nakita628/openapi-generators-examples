import { os } from '@orpc/server'
import {
  DescribeFHIRDatastoreRequestSchema,
  DescribeFHIRDatastoreResponseSchema,
} from '../components'

export const postXAmzTargetHealthLakeDescribeFHIRDatastore = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.DescribeFHIRDatastore',
    description:
      'Gets the properties associated with the FHIR Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.',
    successDescription: 'Success',
  })
  .input(DescribeFHIRDatastoreRequestSchema)
  .output(DescribeFHIRDatastoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
