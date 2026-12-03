import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFpgaImageAttribute',
    description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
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
      FpgaImageId: v.string(),
      Attribute: v.picklist(['description', 'name', 'loadPermission', 'productCodes']),
      Action: v.literal('DescribeFpgaImageAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeFpgaImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeFpgaImageAttribute',
    description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DescribeFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
