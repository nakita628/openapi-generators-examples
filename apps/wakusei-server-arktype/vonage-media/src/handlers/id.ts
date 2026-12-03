import { os } from '@orpc/server'
import { MediaSchema } from '../components'

export const deleteId = os
  .route({
    method: 'DELETE',
    path: '/:id',
    summary: 'Delete a media item',
    description: 'Delete a previously created media item by ID.',
    successStatus: 204,
    successDescription: 'Successfully deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdInfo = os
  .route({
    method: 'GET',
    path: '/:id/info',
    summary: 'Retrieve a media item',
    description: 'Retrieve information about a single media item',
    successDescription: 'Successfully retrieved',
  })
  .output(MediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIdInfo = os
  .route({
    method: 'PUT',
    path: '/:id/info',
    summary: 'Update a media item',
    description: 'Update a previously created media item by ID.',
    successStatus: 204,
    successDescription: 'Successfully updated',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
