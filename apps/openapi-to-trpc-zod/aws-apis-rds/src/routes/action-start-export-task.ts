import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionStartExportTaskRouter = t.router({
  getActionStartExportTask: t.procedure
    .input(
      z.object({
        ExportTaskIdentifier: z.string(),
        SourceArn: z.string(),
        S3BucketName: z.string(),
        IamRoleArn: z.string(),
        KmsKeyId: z.string(),
        S3Prefix: z.string().exactOptional(),
        ExportOnly: z.array(StringSchema).exactOptional(),
        Action: z.literal('StartExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartExportTask: t.procedure
    .input(z.object({ Action: z.literal('StartExportTask'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
