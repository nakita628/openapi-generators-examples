import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    description: 'Lists all tags on a directory.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ResourceId: type(ResourceIdSchema).and(
        type('unknown').describe(
          'Identifier (ID) of the directory for which you want to retrieve tags.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
