import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSchemaVersionsResponseSchema, SchemaIdSchema } from '../components'

export const postXAmzTargetAWSGlueListSchemaVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListSchemaVersions',
    description:
      'Returns a list of schema versions that you have created, with minimal information. Schema versions in Deleted status will not be included in the results. Empty results will be returned if there are no schema versions available.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SchemaId: v.intersect([
        SchemaIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This is a wrapper structure to contain schema identity fields. The structure contains:</p> <ul> <li> <p>SchemaId$SchemaArn: The Amazon Resource Name (ARN) of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> <li> <p>SchemaId$SchemaName: The name of the schema. Either <code>SchemaArn</code> or <code>SchemaName</code> and <code>RegistryName</code> has to be provided.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  )
  .output(ListSchemaVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
