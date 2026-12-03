import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeletePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PlatformArn: z.string().exactOptional(),
      Action: z.literal('DeletePlatformVersion'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeletePlatformVersion'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
