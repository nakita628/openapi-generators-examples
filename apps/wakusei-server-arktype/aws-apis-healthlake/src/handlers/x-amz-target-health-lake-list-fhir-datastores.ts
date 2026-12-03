import { os } from '@orpc/server'
import { type } from 'arktype'
import { DatastoreFilterSchema, ListFHIRDatastoresResponseSchema } from '../components'

export const postXAmzTargetHealthLakeListFHIRDatastores = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.ListFHIRDatastores',
    description:
      'Lists all FHIR Data Stores that are in the user’s account, regardless of Data Store status.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(DatastoreFilterSchema).and(
        type('unknown').describe('Lists all filters associated with a FHIR Data Store request.'),
      ),
    }),
  )
  .output(ListFHIRDatastoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
