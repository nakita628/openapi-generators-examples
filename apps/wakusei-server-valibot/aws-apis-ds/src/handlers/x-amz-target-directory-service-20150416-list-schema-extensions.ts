import { os } from '@orpc/server'
import * as v from 'valibot'
import { DirectoryIdSchema, ListSchemaExtensionsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListSchemaExtensions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
    description: 'Lists all schema extensions applied to a Microsoft AD Directory.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the directory from which to retrieve the schema extension information.',
          ),
        ),
      ]),
    }),
  )
  .output(ListSchemaExtensionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
