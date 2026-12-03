import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ImportApplicationUsageResultSchema,
  S3BucketRegionSchema,
  S3BucketSchema,
  S3KeySchema,
} from '../components'

const t = initTRPC.create()

export const importApplicationUsageRouter = t.router({
  postImportApplicationUsage: t.procedure
    .input(
      z.object({
        sourceS3Location: z
          .object({
            bucket: z
              .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' }))
              .exactOptional(),
            key: z
              .intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' }))
              .exactOptional(),
            region: z
              .intersection(
                S3BucketRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
          }),
      }),
    )
    .output(ImportApplicationUsageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
