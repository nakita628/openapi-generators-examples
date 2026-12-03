import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AvailabilityZone: z.string(),
      Description: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportVolume = os
  .route({
    method: 'POST',
    path: '/#Action=ImportVolume',
    description:
      '<p>Creates an import volume task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead. To import a disk to a snapshot, use <a>ImportSnapshot</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#importing-your-volumes-into-amazon-ebs">Importing Disks to Amazon EBS</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ImportVolume'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
