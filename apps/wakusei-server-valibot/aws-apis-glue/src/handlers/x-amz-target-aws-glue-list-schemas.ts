import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      RegistryId: v.optional(
        v.intersect([
          RegistryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
