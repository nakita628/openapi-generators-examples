import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BackupIdsSchema, DescribeBackupsResponseSchema, FiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          BackupIds: v.intersect([
            BackupIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
              ),
            ),
          ]),
          Filters: v.intersect([
            FiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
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
