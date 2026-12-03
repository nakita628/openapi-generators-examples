import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    description: 'Lists all tags on a directory.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('Identifier (ID) of the directory for which you want to retrieve tags.'),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
