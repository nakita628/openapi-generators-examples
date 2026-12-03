import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetUserDefinedFunctionsResponseSchema,
  NameStringSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetUserDefinedFunctions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions',
    description: 'Retrieves multiple function definitions from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type(CatalogIdStringSchema).and(
        type('unknown').describe(
          'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
        ),
      ),
      'DatabaseName?': type(NameStringSchema).and(
        type('unknown').describe(
          'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
        ),
      ),
      Pattern: type(NameStringSchema).and(
        type('unknown').describe(
          'An optional function-name pattern string that filters the function definitions returned.',
        ),
      ),
    }),
  )
  .output(GetUserDefinedFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
