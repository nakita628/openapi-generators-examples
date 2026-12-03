import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContainerFormatSchema,
  DiskImageFormatSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateInstanceExportTask = os
  .route({
    method: 'GET',
    path: '/#Action=CreateInstanceExportTask',
    description:
      '<p>Exports a running or stopped instance to an Amazon S3 bucket.</p> <p>For information about the supported operating systems, image formats, and known limitations for the types of instances you can export, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html">Exporting an instance as a VM Using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Description: z.string().exactOptional(),
      ExportToS3: z
        .object({
          ContainerFormat: z
            .intersection(
              ContainerFormatSchema,
              z
                .any()
                .meta({
                  description:
                    'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
                }),
            )
            .exactOptional(),
          DiskImageFormat: z
            .intersection(
              DiskImageFormatSchema,
              z.any().meta({ description: 'The format for the exported image.' }),
            )
            .exactOptional(),
          S3Bucket: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
                }),
            )
            .exactOptional(),
          S3Prefix: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes an export instance task.' }),
      InstanceId: z.string(),
      TargetEnvironment: z.enum(['citrix', 'vmware', 'microsoft']),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateInstanceExportTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateInstanceExportTask = os
  .route({
    method: 'POST',
    path: '/#Action=CreateInstanceExportTask',
    description:
      '<p>Exports a running or stopped instance to an Amazon S3 bucket.</p> <p>For information about the supported operating systems, image formats, and known limitations for the types of instances you can export, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html">Exporting an instance as a VM Using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateInstanceExportTask'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
