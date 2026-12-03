import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResetFpgaImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetFpgaImageAttribute',
    description:
      'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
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
      Attribute: v.optional(v.literal('loadPermission')),
      Action: v.literal('ResetFpgaImageAttribute'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('ResetFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
