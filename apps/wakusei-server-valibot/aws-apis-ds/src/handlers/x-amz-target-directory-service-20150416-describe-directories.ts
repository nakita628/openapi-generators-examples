import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeDirectoriesResultSchema, DirectoryIdsSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeDirectories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeDirectories',
    description:
      '<p>Obtains information about the directories that belong to this account.</p> <p>You can retrieve information about specific directories by passing the directory identifiers in the <code>DirectoryIds</code> parameter. Otherwise, all directories that belong to the current account are returned.</p> <p>This operation supports pagination with the use of the <code>NextToken</code> request and response parameters. If more results are available, the <code>DescribeDirectoriesResult.NextToken</code> member contains a token that you pass in the next call to <a>DescribeDirectories</a> to retrieve the next set of items.</p> <p>You can also specify a maximum number of return results with the <code>Limit</code> parameter.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryIds: v.optional(
        v.intersect([
          DirectoryIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeDirectoriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
