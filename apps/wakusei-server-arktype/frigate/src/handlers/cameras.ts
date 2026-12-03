import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteCamerasCameraName = os
  .route({
    method: 'DELETE',
    path: '/cameras/{camera_name}',
    tags: ['Camera'],
    summary: 'Delete Camera',
    description:
      '**Access:** Admin role required.\n\nDelete a camera and all its associated data.\n\nRemoves the camera from config, stops processes, and cleans up\nall database entries and media files.\n\nArgs:\n    camera_name: Name of the camera to delete\n    delete_exports: Whether to also delete exports for this camera',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      camera_name: type('string'),
      'delete_exports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
