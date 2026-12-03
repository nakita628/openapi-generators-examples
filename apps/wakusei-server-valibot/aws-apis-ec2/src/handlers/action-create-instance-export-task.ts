import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Description: v.optional(v.string()),
      ExportToS3: v.pipe(
        v.partial(
          v.object({
            ContainerFormat: v.intersect([
              ContainerFormatSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
                ),
              ),
            ]),
            DiskImageFormat: v.intersect([
              DiskImageFormatSchema,
              v.pipe(v.any(), v.description('The format for the exported image.')),
            ]),
            S3Bucket: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
                ),
              ),
            ]),
            S3Prefix: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
                ),
              ),
            ]),
          }),
        ),
        v.description('Describes an export instance task.'),
      ),
      InstanceId: v.string(),
      TargetEnvironment: v.picklist(['citrix', 'vmware', 'microsoft']),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateInstanceExportTask'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('CreateInstanceExportTask'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
