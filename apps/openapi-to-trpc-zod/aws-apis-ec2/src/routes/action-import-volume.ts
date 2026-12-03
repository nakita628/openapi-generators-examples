import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DiskImageFormatSchema, ImportManifestUrlSchema, LongSchema } from '../components'

const t = initTRPC.create()

export const ActionImportVolumeRouter = t.router({
  getActionImportVolume: t.procedure
    .input(
      z.object({
        AvailabilityZone: z.string(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Image: z
          .object({
            Bytes: z.intersection(
              LongSchema,
              z.any().meta({ description: 'The size of the disk image, in GiB.' }),
            ),
            Format: z.intersection(
              DiskImageFormatSchema,
              z.any().meta({ description: 'The disk image format.' }),
            ),
            ImportManifestUrl: z.intersection(
              ImportManifestUrlSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                }),
            ),
          })
          .meta({ description: 'Describes a disk image.' }),
        Volume: z
          .object({
            Size: z.intersection(
              LongSchema,
              z.any().meta({ description: 'The size of the volume, in GiB.' }),
            ),
          })
          .meta({ description: 'Describes an EBS volume.' }),
        Action: z.literal('ImportVolume'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportVolume: t.procedure
    .input(z.object({ Action: z.literal('ImportVolume'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
