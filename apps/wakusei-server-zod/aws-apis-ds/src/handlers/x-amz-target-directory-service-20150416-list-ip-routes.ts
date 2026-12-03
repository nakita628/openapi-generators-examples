import { os } from '@orpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListIpRoutesResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListIpRoutes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
    description: 'Lists the address blocks that you have added to a directory.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
          }),
      ),
    }),
  )
  .output(ListIpRoutesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
