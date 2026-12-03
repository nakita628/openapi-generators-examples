import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetClassificationExportConfigurationResponseSchema,
  PutClassificationExportConfigurationResponseSchema,
  S3DestinationSchema,
} from '../components'

const t = initTRPC.create()

export const classificationExportConfigurationRouter = t.router({
  getClassificationExportConfiguration: t.procedure
    .output(GetClassificationExportConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassificationExportConfiguration: t.procedure
    .input(
      z.object({
        configuration: z
          .object({
            s3Destination: z
              .intersection(
                S3DestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          }),
      }),
    )
    .output(PutClassificationExportConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
