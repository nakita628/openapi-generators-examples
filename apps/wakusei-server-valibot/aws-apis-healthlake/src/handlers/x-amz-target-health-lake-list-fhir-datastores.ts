import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          DatastoreFilterSchema,
          v.pipe(
            v.any(),
            v.description('Lists all filters associated with a FHIR Data Store request.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListFHIRDatastoresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
