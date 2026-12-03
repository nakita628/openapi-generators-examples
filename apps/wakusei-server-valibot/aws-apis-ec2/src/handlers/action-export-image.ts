import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClientToken: v.optional(v.string()),
      Description: v.optional(v.string()),
      DiskImageFormat: v.picklist(['VMDK', 'RAW', 'VHD']),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ImageId: v.string(),
      S3ExportLocation: v.pipe(
        v.object({
          S3Bucket: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The destination Amazon S3 bucket.')),
          ]),
          S3Prefix: v.optional(
            v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The prefix (logical hierarchy) in the bucket.')),
            ]),
          ),
        }),
        v.description('Describes the destination for an export image task.'),
      ),
      RoleName: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('ExportImage'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ExportImage'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
