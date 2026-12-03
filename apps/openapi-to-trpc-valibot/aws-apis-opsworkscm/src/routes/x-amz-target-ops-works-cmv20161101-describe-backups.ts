import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BackupIdSchema, DescribeBackupsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeBackupsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeBackups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          BackupId: v.intersect([
            BackupIdSchema,
            v.pipe(v.any(), v.description('Describes a single backup. ')),
          ]),
          ServerName: v.intersect([
            ServerNameSchema,
            v.pipe(
              v.any(),
              v.description('Returns backups for the server with the specified ServerName. '),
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
