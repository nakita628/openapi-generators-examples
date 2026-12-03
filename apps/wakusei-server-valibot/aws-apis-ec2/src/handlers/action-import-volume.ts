import { os } from '@orpc/server'
import * as v from 'valibot'
import { DiskImageFormatSchema, ImportManifestUrlSchema, LongSchema } from '../components'

export const getActionImportVolume = os
  .route({
    method: 'GET',
    path: '/#Action=ImportVolume',
    description:
      '<p>Creates an import volume task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead. To import a disk to a snapshot, use <a>ImportSnapshot</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#importing-your-volumes-into-amazon-ebs">Importing Disks to Amazon EBS</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AvailabilityZone: v.string(),
      Description: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportVolume = os
  .route({
    method: 'POST',
    path: '/#Action=ImportVolume',
    description:
      '<p>Creates an import volume task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead. To import a disk to a snapshot, use <a>ImportSnapshot</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#importing-your-volumes-into-amazon-ebs">Importing Disks to Amazon EBS</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ImportVolume'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
