import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  CreateWorldExportJobResponseSchema,
  S3BucketSchema,
  S3KeySchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createWorldExportJobRouter = t.router({
  postCreateWorldExportJob: t.procedure
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          })
          .exactOptional(),
        worlds: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
          }),
        outputLocation: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketSchema,
                z.any().meta({ description: 'The S3 bucket for output.' }),
              )
              .exactOptional(),
            s3Prefix: z
              .intersection(
                S3KeySchema,
                z
                  .any()
                  .meta({
                    description:
                      'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The output location.' }),
        iamRole: z
          .string()
          .regex(/arn:aws:iam::\w+:role\/.*/)
          .min(1)
          .max(255)
          .meta({
            description:
              'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the world export job.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
