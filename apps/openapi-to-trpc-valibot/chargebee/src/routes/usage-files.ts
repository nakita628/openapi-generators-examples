import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UsageFileSchema } from '../components'

const t = initTRPC.create()

export const usageFilesRouter = t.router({
  getUsageFilesUsageFileIdProcessingStatus: t.procedure
    .input(v.object({ 'usage-file-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          usage_file: v.pipe(
            UsageFileSchema,
            v.description('Resource object representing usage_file\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageFilesUploadUrl: t.procedure
    .output(
      v.pipe(
        v.object({
          usage_file: v.pipe(
            UsageFileSchema,
            v.description('Resource object representing usage_file\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
