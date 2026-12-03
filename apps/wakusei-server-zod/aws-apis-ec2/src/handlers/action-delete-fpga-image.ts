import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteFpgaImage = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteFpgaImage',
    description: 'Deletes the specified Amazon FPGA Image (AFI).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      FpgaImageId: z.string(),
      Action: z.literal('DeleteFpgaImage'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteFpgaImage'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
