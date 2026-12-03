import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3GenerateUploadUrl: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        blockId: z.string(),
        fileName: z.string(),
        fileType: z.string().exactOptional(),
        fileSize: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        presignedUrl: z.string(),
        formData: z.record(z.string(), z.string()),
        fileType: z.string().exactOptional(),
        maxFileSize: z.number().exactOptional(),
        fileUrl: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
