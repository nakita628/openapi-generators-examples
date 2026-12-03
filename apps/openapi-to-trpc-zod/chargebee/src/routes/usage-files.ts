import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UsageFileSchema } from '../components'

const t = initTRPC.create()

export const usageFilesRouter = t.router({
  getUsageFilesUsageFileIdProcessingStatus: t.procedure
    .input(z.object({ 'usage-file-id': z.string() }))
    .output(
      z
        .object({
          usage_file: UsageFileSchema.meta({
            description: 'Resource object representing usage_file\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageFilesUploadUrl: t.procedure
    .output(
      z
        .object({
          usage_file: UsageFileSchema.meta({
            description: 'Resource object representing usage_file\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
