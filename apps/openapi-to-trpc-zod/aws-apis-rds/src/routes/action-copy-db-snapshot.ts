import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBSnapshotRouter = t.router({
  getActionCopyDBSnapshot: t.procedure
    .input(
      z.object({
        SourceDBSnapshotIdentifier: z.string(),
        TargetDBSnapshotIdentifier: z.string(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        CopyTags: z.boolean().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        TargetCustomAvailabilityZone: z.string().exactOptional(),
        CopyOptionGroup: z.boolean().exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CopyDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBSnapshot: t.procedure
    .input(z.object({ Action: z.literal('CopyDBSnapshot'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
