import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBClusterSnapshotRouter = t.router({
  getActionCopyDBClusterSnapshot: t.procedure
    .input(
      z.object({
        SourceDBClusterSnapshotIdentifier: z.string(),
        TargetDBClusterSnapshotIdentifier: z.string(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        CopyTags: z.boolean().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CopyDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBClusterSnapshot: t.procedure
    .input(
      z.object({ Action: z.literal('CopyDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
