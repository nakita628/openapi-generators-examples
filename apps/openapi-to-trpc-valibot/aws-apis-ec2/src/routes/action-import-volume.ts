import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DiskImageFormatSchema, ImportManifestUrlSchema, LongSchema } from '../components'

const t = initTRPC.create()

export const ActionImportVolumeRouter = t.router({
  getActionImportVolume: t.procedure
    .input(
      v.object({
        AvailabilityZone: v.string(),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Image: v.pipe(
          v.object({
            Bytes: v.intersect([
              LongSchema,
              v.pipe(v.any(), v.description('The size of the disk image, in GiB.')),
            ]),
            Format: v.intersect([
              DiskImageFormatSchema,
              v.pipe(v.any(), v.description('The disk image format.')),
            ]),
            ImportManifestUrl: v.intersect([
              ImportManifestUrlSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                ),
              ),
            ]),
          }),
          v.description('Describes a disk image.'),
        ),
        Volume: v.pipe(
          v.object({
            Size: v.intersect([
              LongSchema,
              v.pipe(v.any(), v.description('The size of the volume, in GiB.')),
            ]),
          }),
          v.description('Describes an EBS volume.'),
        ),
        Action: v.literal('ImportVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportVolume: t.procedure
    .input(v.object({ Action: v.literal('ImportVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
