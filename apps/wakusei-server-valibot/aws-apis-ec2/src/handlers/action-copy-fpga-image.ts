import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCopyFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=CopyFpgaImage',
    description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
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
      SourceFpgaImageId: v.string(),
      Description: v.optional(v.string()),
      Name: v.optional(v.string()),
      SourceRegion: v.string(),
      ClientToken: v.optional(v.string()),
      Action: v.literal('CopyFpgaImage'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCopyFpgaImage = os
  .route({
    method: 'POST',
    path: '/#Action=CopyFpgaImage',
    description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CopyFpgaImage'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
