import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
        ]),
      ),
      DatabaseName: v.optional(
        v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
            ),
          ),
        ]),
      ),
      Pattern: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional function-name pattern string that filters the function definitions returned.',
          ),
        ),
      ]),
    }),
  )
  .output(GetUserDefinedFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
