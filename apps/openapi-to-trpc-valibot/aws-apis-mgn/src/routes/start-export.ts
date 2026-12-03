import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StartExportResponseSchema } from '../components'

const t = initTRPC.create()

export const StartExportRouter = t.router({
  postStartExport: t.procedure
    .input(
      v.object({
        s3Bucket: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/)),
          v.description('Start export request s3 bucket.'),
        ),
        s3BucketOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12)),
            v.description('Start export request s3 bucket owner.'),
          ),
        ),
        s3Key: v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/)),
          v.description('Start export request s3key.'),
        ),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
