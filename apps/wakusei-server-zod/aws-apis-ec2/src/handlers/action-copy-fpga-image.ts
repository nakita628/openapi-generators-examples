import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCopyFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=CopyFpgaImage',
    description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      SourceFpgaImageId: z.string(),
      Description: z.string().exactOptional(),
      Name: z.string().exactOptional(),
      SourceRegion: z.string(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('CopyFpgaImage'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('CopyFpgaImage'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
