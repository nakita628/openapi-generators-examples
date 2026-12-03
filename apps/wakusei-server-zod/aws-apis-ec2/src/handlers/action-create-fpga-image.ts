import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

export const getActionCreateFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=CreateFpgaImage',
    description:
      '<p>Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP).</p> <p>The create operation is asynchronous. To verify that the AFI is ready for use, check the output logs.</p> <p>An AFI contains the FPGA bitstream that is ready to download to an FPGA. You can securely deploy an AFI on multiple FPGA-accelerated instances. For more information, see the <a href="https://github.com/aws/aws-fpga/">Amazon Web Services FPGA Hardware Development Kit</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InputStorageLocation: z
        .object({
          Bucket: z
            .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
            .exactOptional(),
          Key: z
            .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
            .exactOptional(),
        })
        .meta({ description: 'Describes a storage location in Amazon S3.' }),
      LogsStorageLocation: z
        .object({
          Bucket: z
            .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
            .exactOptional(),
          Key: z
            .intersection(StringSchema, z.any().meta({ description: 'The key.' }))
            .exactOptional(),
        })
        .meta({ description: 'Describes a storage location in Amazon S3.' })
        .exactOptional(),
      Description: z.string().exactOptional(),
      Name: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateFpgaImage'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateFpgaImage = os
  .route({
    method: 'POST',
    path: '/#Action=CreateFpgaImage',
    description:
      '<p>Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP).</p> <p>The create operation is asynchronous. To verify that the AFI is ready for use, check the output logs.</p> <p>An AFI contains the FPGA bitstream that is ready to download to an FPGA. You can securely deploy an AFI on multiple FPGA-accelerated instances. For more information, see the <a href="https://github.com/aws/aws-fpga/">Amazon Web Services FPGA Hardware Development Kit</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateFpgaImage'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
