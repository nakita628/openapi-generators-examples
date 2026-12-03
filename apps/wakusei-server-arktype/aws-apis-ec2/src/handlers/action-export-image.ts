import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

export const getActionExportImage = os
  .route({
    method: 'GET',
    path: '/#Action=ExportImage',
    description:
      'Exports an Amazon Machine Image (AMI) to a VM file. For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html">Exporting a VM directly from an Amazon Machine Image (AMI)</a> in the <i>VM Import/Export User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ClientToken?': type('string'),
      'Description?': type('string'),
      DiskImageFormat: type("'VMDK' | 'RAW' | 'VHD'"),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ImageId: type('string'),
      S3ExportLocation: type({
        S3Bucket: type(StringSchema).and(
          type('unknown').describe('The destination Amazon S3 bucket.'),
        ),
        'S3Prefix?': type(StringSchema).and(
          type('unknown').describe('The prefix (logical hierarchy) in the bucket.'),
        ),
      }).describe('Describes the destination for an export image task.'),
      'RoleName?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'ExportImage'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExportImage = os
  .route({
    method: 'POST',
    path: '/#Action=ExportImage',
    description:
      'Exports an Amazon Machine Image (AMI) to a VM file. For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html">Exporting a VM directly from an Amazon Machine Image (AMI)</a> in the <i>VM Import/Export User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ExportImage'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
