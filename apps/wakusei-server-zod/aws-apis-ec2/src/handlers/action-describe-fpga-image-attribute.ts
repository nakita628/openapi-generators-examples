import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFpgaImageAttribute',
    description: 'Describes the specified attribute of the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      FpgaImageId: z.string(),
      Attribute: z.enum(['description', 'name', 'loadPermission', 'productCodes']),
      Action: z.literal('DescribeFpgaImageAttribute'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DescribeFpgaImageAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
