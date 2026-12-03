import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, DescribeBackupsResponseSchema, FiltersSchema } from '../components'

export const postXAmzTargetBaldrApiServiceDescribeBackups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.DescribeBackups',
    description:
      '<p>Gets information about backups of AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the backups. When the response contains only a subset of backups, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeBackups</code> request to get more backups. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more backups to get.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
            }),
        )
        .exactOptional(),
      SortAscending: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                'Designates whether or not to sort the return backups by ascending chronological order of generation.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeBackupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
