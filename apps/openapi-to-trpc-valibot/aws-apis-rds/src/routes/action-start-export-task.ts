import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionStartExportTaskRouter = t.router({
  getActionStartExportTask: t.procedure
    .input(
      v.object({
        ExportTaskIdentifier: v.string(),
        SourceArn: v.string(),
        S3BucketName: v.string(),
        IamRoleArn: v.string(),
        KmsKeyId: v.string(),
        S3Prefix: v.optional(v.string()),
        ExportOnly: v.optional(v.array(StringSchema)),
        Action: v.literal('StartExportTask'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartExportTask: t.procedure
    .input(v.object({ Action: v.literal('StartExportTask'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
