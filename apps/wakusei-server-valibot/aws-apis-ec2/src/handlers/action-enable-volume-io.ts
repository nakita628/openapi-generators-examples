import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableVolumeIO = os
  .route({
    method: 'GET',
    path: '/#Action=EnableVolumeIO',
    description:
      'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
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
      VolumeId: v.string(),
      Action: v.literal('EnableVolumeIO'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('EnableVolumeIO'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
