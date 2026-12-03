import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UsageFileSchema } from '../components'

const t = initTRPC.create()

export const usageFilesRouter = t.router({
  getUsageFilesUsageFileIdProcessingStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'usage-file-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_file: UsageFileSchema.annotate({
            description: 'Resource object representing usage_file\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageFilesUploadUrl: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_file: UsageFileSchema.annotate({
            description: 'Resource object representing usage_file\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
