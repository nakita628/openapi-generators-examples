import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      camera_name: z.string(),
      delete_exports: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
