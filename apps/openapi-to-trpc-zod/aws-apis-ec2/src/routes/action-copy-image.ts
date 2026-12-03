import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCopyImageRouter = t.router({
  getActionCopyImage: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        Encrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        Name: z.string(),
        SourceImageId: z.string(),
        SourceRegion: z.string(),
        DestinationOutpostArn: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        CopyImageTags: z.boolean().exactOptional(),
        Action: z.literal('CopyImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyImage: t.procedure
    .input(z.object({ Action: z.literal('CopyImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
