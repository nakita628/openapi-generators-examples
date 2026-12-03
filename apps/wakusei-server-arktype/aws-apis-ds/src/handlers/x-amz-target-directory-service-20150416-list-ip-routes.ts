import { os } from '@orpc/server'
import { type } from 'arktype'
import { DirectoryIdSchema, ListIpRoutesResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListIpRoutes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListIpRoutes',
    description: 'Lists the address blocks that you have added to a directory.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(
          'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
        ),
      ),
    }),
  )
  .output(ListIpRoutesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
