import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartExportResponseSchema } from '../components'

const t = initTRPC.create()

export const StartExportRouter = t.router({
  postStartExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          s3Bucket: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9.\-_]{1,255}$/)).annotate({
            description: 'Start export request s3 bucket.',
          }),
          s3BucketOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[0-9]{12,}/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ).annotate({ description: 'Start export request s3 bucket owner.' }),
          ),
          s3Key: Schema.String.check(Schema.isPattern(/^[^\x00]{1,1020}\.csv$/)).annotate({
            description: 'Start export request s3key.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
