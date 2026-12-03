import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InputStorageLocation: v.pipe(
        v.partial(
          v.object({
            Bucket: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The name of the S3 bucket.')),
            ]),
            Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
          }),
        ),
        v.description('Describes a storage location in Amazon S3.'),
      ),
      LogsStorageLocation: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Bucket: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The name of the S3 bucket.')),
              ]),
              Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key.'))]),
            }),
          ),
          v.description('Describes a storage location in Amazon S3.'),
        ),
      ),
      Description: v.optional(v.string()),
      Name: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateFpgaImage'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('CreateFpgaImage'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
