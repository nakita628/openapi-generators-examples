import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeSnapshotsResultSchema, DirectoryIdSchema, SnapshotIdsSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
    description:
      '<p>Obtains information about the directory snapshots that belong to this account.</p> <p>This operation supports pagination with the use of the <i>NextToken</i> request and response parameters. If more results are available, the <i>DescribeSnapshots.NextToken</i> member contains a token that you pass in the next call to <a>DescribeSnapshots</a> to retrieve the next set of items.</p> <p>You can also specify a maximum number of return results with the <i>Limit</i> parameter.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z
        .intersection(
          DirectoryIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the directory for which to retrieve snapshot information.',
            }),
        )
        .exactOptional(),
      SnapshotIds: z
        .intersection(
          SnapshotIdsSchema,
          z
            .any()
            .meta({
              description:
                'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
