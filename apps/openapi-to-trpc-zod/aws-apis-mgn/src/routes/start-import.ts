import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountIDSchema,
  S3BucketNameSchema,
  S3KeySchema,
  StartImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const StartImportRouter = t.router({
  postStartImport: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'Start import request client token.' })
          .exactOptional(),
        s3BucketSource: z
          .object({
            s3Bucket: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
              )
              .exactOptional(),
            s3BucketOwner: z
              .intersection(
                AccountIDSchema,
                z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
              )
              .exactOptional(),
            s3Key: z
              .intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' }))
              .exactOptional(),
          })
          .meta({ description: 'S3 bucket source.' }),
      }),
    )
    .output(StartImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
