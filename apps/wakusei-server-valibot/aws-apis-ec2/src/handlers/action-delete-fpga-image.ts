import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFpgaImage',
    description: 'Deletes the specified Amazon FPGA Image (AFI).',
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
      Action: v.literal('DeleteFpgaImage'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteFpgaImage = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteFpgaImage',
    description: 'Deletes the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteFpgaImage'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
