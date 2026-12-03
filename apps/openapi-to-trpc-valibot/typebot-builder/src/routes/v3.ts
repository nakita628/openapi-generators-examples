import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3GenerateUploadUrl: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
        fileType: v.optional(v.string()),
        fileSize: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        presignedUrl: v.string(),
        formData: v.record(v.string(), v.string()),
        fileType: v.optional(v.string()),
        maxFileSize: v.optional(v.number()),
        fileUrl: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
