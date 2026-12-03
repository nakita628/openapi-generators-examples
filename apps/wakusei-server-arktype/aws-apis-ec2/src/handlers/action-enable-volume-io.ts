import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableVolumeIO = os
  .route({
    method: 'GET',
    path: '/#Action=EnableVolumeIO',
    description:
      'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      VolumeId: type('string'),
      Action: type("'EnableVolumeIO'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'EnableVolumeIO'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
