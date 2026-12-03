import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          DatastoreFilterSchema,
          z
            .any()
            .meta({ description: 'Lists all filters associated with a FHIR Data Store request.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFHIRDatastoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
