import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BackupIdSchema, DescribeBackupsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeBackupsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeBackups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BackupId: z
          .intersection(
            BackupIdSchema,
            z.any().meta({ description: 'Describes a single backup. ' }),
          )
          .exactOptional(),
        ServerName: z
          .intersection(
            ServerNameSchema,
            z
              .any()
              .meta({
                description: 'Returns backups for the server with the specified ServerName. ',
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
