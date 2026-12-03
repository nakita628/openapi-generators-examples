import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BackupIdsSchema, DescribeBackupsResponseSchema, FiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BackupIds: z
          .intersection(
            BackupIdsSchema,
            z
              .any()
              .meta({
                description:
                  "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBackupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
