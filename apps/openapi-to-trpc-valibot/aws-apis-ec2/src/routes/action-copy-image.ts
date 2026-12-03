import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCopyImageRouter = t.router({
  getActionCopyImage: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        Description: v.optional(v.string()),
        Encrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        Name: v.string(),
        SourceImageId: v.string(),
        SourceRegion: v.string(),
        DestinationOutpostArn: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        CopyImageTags: v.optional(v.boolean()),
        Action: v.literal('CopyImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyImage: t.procedure
    .input(v.object({ Action: v.literal('CopyImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
