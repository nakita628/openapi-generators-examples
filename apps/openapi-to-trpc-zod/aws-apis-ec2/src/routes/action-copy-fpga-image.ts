import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCopyFpgaImageRouter = t.router({
  getActionCopyFpgaImage: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        SourceFpgaImageId: z.string(),
        Description: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        SourceRegion: z.string(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CopyFpgaImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyFpgaImage: t.procedure
    .input(z.object({ Action: z.literal('CopyFpgaImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
