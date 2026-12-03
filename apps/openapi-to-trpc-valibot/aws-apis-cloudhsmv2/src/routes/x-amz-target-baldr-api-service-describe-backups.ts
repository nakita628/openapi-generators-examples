import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema, DescribeBackupsResponseSchema, FiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceDescribeBackupsRouter = t.router({
  postXAmzTargetBaldrApiServiceDescribeBackups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>backupIds</code> filter to return only the specified backups. Specify backups by their backup identifier (ID).</p> <p>Use the <code>sourceBackupIds</code> filter to return only the backups created from a source backup. The <code>sourceBackupID</code> of a source backup is returned by the <a>CopyBackupToRegion</a> operation.</p> <p>Use the <code>clusterIds</code> filter to return only the backups for the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>states</code> filter to return only backups that match the specified state.</p> <p>Use the <code>neverExpires</code> filter to return backups filtered by the value in the <code>neverExpires</code> parameter. <code>True</code> returns all backups exempt from the backup retention policy. <code>False</code> returns all backups with a backup retention policy defined at the cluster.</p>',
              ),
            ),
          ]),
          SortAscending: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Designates whether or not to sort the return backups by ascending chronological order of generation.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeBackupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
