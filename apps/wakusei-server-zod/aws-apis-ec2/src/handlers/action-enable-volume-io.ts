import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableVolumeIO = os
  .route({
    method: 'GET',
    path: '/#Action=EnableVolumeIO',
    description:
      'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VolumeId: z.string(),
      Action: z.literal('EnableVolumeIO'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableVolumeIO = os
  .route({
    method: 'POST',
    path: '/#Action=EnableVolumeIO',
    description:
      'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('EnableVolumeIO'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
