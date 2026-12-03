import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBSnapshotRouter = t.router({
  getActionCopyDBSnapshot: t.procedure
    .input(
      v.object({
        SourceDBSnapshotIdentifier: v.string(),
        TargetDBSnapshotIdentifier: v.string(),
        KmsKeyId: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        CopyTags: v.optional(v.boolean()),
        PreSignedUrl: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        TargetCustomAvailabilityZone: v.optional(v.string()),
        CopyOptionGroup: v.optional(v.boolean()),
        SourceRegion: v.optional(v.string()),
        Action: v.literal('CopyDBSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBSnapshot: t.procedure
    .input(v.object({ Action: v.literal('CopyDBSnapshot'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
