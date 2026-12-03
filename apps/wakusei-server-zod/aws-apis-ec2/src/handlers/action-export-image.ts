import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ClientToken: z.string().exactOptional(),
      Description: z.string().exactOptional(),
      DiskImageFormat: z.enum(['VMDK', 'RAW', 'VHD']),
      DryRun: z.stringbool().exactOptional(),
      ImageId: z.string(),
      S3ExportLocation: z
        .object({
          S3Bucket: z.intersection(
            StringSchema,
            z.any().meta({ description: 'The destination Amazon S3 bucket.' }),
          ),
          S3Prefix: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The prefix (logical hierarchy) in the bucket.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Describes the destination for an export image task.' }),
      RoleName: z.string().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ExportImage'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ExportImage'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
