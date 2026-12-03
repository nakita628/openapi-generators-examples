import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTriggersStatusCameraName = os
  .route({
    method: 'GET',
    path: '/triggers/status/{camera_name}',
    tags: ['Events'],
    summary: 'Get triggers status',
    description:
      '**Access:** Admin role required.\n\nGets the status of all triggers for a specific camera.\n    Returns a success message or an error if the camera is not found.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ camera_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
