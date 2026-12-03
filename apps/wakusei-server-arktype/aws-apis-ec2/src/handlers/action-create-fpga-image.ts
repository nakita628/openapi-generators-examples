import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InputStorageLocation: type({
        'Bucket?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
        'Key?': type(StringSchema).and(type('unknown').describe('The key.')),
      }).describe('Describes a storage location in Amazon S3.'),
      'LogsStorageLocation?': type({
        'Bucket?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
        'Key?': type(StringSchema).and(type('unknown').describe('The key.')),
      }).describe('Describes a storage location in Amazon S3.'),
      'Description?': type('string'),
      'Name?': type('string'),
      'ClientToken?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      Action: type("'CreateFpgaImage'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateFpgaImage'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
