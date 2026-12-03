import { os } from '@orpc/server'
import { type } from 'arktype'
import { DirectoryIdSchema, ListSchemaExtensionsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListSchemaExtensions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListSchemaExtensions',
    description: 'Lists all schema extensions applied to a Microsoft AD Directory.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(
          'The identifier of the directory from which to retrieve the schema extension information.',
        ),
      ),
    }),
  )
  .output(ListSchemaExtensionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
