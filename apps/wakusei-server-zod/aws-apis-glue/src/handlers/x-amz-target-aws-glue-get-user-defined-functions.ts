import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .intersection(
          CatalogIdStringSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
            }),
        )
        .exactOptional(),
      DatabaseName: z
        .intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
            }),
        )
        .exactOptional(),
      Pattern: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'An optional function-name pattern string that filters the function definitions returned.',
          }),
      ),
    }),
  )
  .output(GetUserDefinedFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
