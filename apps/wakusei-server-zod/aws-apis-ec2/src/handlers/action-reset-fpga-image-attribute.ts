import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetFpgaImageAttribute',
    description:
      'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      FpgaImageId: z.string(),
      Attribute: z.literal('loadPermission').exactOptional(),
      Action: z.literal('ResetFpgaImageAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetFpgaImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetFpgaImageAttribute',
    description:
      'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ResetFpgaImageAttribute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
