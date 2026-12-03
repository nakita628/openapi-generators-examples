import { os } from '@orpc/server'
import { type } from 'arktype'
import { NewVolumeSchema, VolumeAndTokenSchema, VolumeSchema } from '../components'

export const getVolumes = os
  .route({
    method: 'GET',
    path: '/volumes',
    tags: ['volumes'],
    summary: 'List team volumes',
    description: 'List all team volumes',
    successDescription: 'Successfully listed all team volumes',
  })
  .output(type(VolumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({
    method: 'POST',
    path: '/volumes',
    tags: ['volumes'],
    summary: 'Create team volume',
    description: 'Create a new team volume',
    successStatus: 201,
    successDescription: 'Successfully created a new team volume',
  })
  .input(NewVolumeSchema)
  .output(VolumeAndTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesVolumeID = os
  .route({
    method: 'GET',
    path: '/volumes/{volumeID}',
    tags: ['volumes'],
    summary: 'Team volume',
    description: 'Get team volume info',
    successDescription: 'Successfully retrieved a team volume',
  })
  .input(type({ volumeID: type('string') }))
  .output(VolumeAndTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesVolumeID = os
  .route({
    method: 'DELETE',
    path: '/volumes/{volumeID}',
    tags: ['volumes'],
    summary: 'Delete team volume',
    description: 'Delete a team volume',
    successStatus: 204,
    successDescription: 'Successfully deleted a team volume',
  })
  .input(type({ volumeID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
