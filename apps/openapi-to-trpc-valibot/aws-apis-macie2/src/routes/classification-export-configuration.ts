import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        configuration: v.pipe(
          v.partial(
            v.object({
              s3Destination: v.intersect([
                S3DestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          ),
        ),
      }),
    )
    .output(PutClassificationExportConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
