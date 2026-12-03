import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResultSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    description: 'Lists all tags on a directory.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceId: z.intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'Identifier (ID) of the directory for which you want to retrieve tags.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
