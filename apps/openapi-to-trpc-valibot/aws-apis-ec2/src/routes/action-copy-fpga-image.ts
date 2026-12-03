import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCopyFpgaImageRouter = t.router({
  getActionCopyFpgaImage: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        SourceFpgaImageId: v.string(),
        Description: v.optional(v.string()),
        Name: v.optional(v.string()),
        SourceRegion: v.string(),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CopyFpgaImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyFpgaImage: t.procedure
    .input(v.object({ Action: v.literal('CopyFpgaImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
