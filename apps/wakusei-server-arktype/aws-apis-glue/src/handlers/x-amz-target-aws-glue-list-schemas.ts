import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSchemasResponseSchema, RegistryIdSchema } from '../components'

export const postXAmzTargetAWSGlueListSchemas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListSchemas',
    description:
      '<p>Returns a list of schemas with minimal details. Schemas in Deleting status will not be included in the results. Empty results will be returned if there are no schemas available.</p> <p>When the <code>RegistryId</code> is not provided, all the schemas across registries will be part of the API response.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'RegistryId?': type(RegistryIdSchema).and(
        type('unknown').describe(
          'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
        ),
      ),
    }),
  )
  .output(ListSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
