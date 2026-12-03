import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Description?': type('string'),
      ExportToS3: type({
        'ContainerFormat?': type(ContainerFormatSchema).and(
          type('unknown').describe(
            'The container format used to combine disk images with metadata (such as OVF). If absent, only the disk image is exported.',
          ),
        ),
        'DiskImageFormat?': type(DiskImageFormatSchema).and(
          type('unknown').describe('The format for the exported image.'),
        ),
        'S3Bucket?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon S3 bucket for the destination image. The destination bucket must exist and have an access control list (ACL) attached that specifies the Region-specific canonical account ID for the <code>Grantee</code>. For more information about the ACL to your S3 bucket, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html#vmexport-prerequisites">Prerequisites</a> in the VM Import/Export User Guide.',
          ),
        ),
        'S3Prefix?': type(StringSchema).and(
          type('unknown').describe(
            "The image is written to a single object in the Amazon S3 bucket at the S3 key s3prefix + exportTaskId + '.' + diskImageFormat.",
          ),
        ),
      }).describe('Describes an export instance task.'),
      InstanceId: type('string'),
      TargetEnvironment: type("'citrix' | 'vmware' | 'microsoft'"),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'CreateInstanceExportTask'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateInstanceExportTask'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
