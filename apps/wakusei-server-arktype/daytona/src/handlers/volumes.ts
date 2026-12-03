import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

export const getVolumes = os
  .route({
    method: 'GET',
    path: '/volumes',
    tags: ['volumes'],
    summary: 'List all volumes',
    successDescription: 'List of all volumes',
  })
  .input(
    type({
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(VolumeDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({
    method: 'POST',
    path: '/volumes',
    tags: ['volumes'],
    summary: 'Create a new volume',
    successDescription: 'The volume has been successfully created.',
  })
  .input(CreateVolumeSchema)
  .output(VolumeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesVolumeId = os
  .route({
    method: 'GET',
    path: '/volumes/{volumeId}',
    tags: ['volumes'],
    summary: 'Get volume details',
    successDescription: 'Volume details',
  })
  .input(type({ volumeId: type('string') }))
  .output(VolumeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesVolumeId = os
  .route({
    method: 'DELETE',
    path: '/volumes/{volumeId}',
    tags: ['volumes'],
    summary: 'Delete volume',
    successDescription: 'Volume has been marked for deletion',
  })
  .input(type({ volumeId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesByNameName = os
  .route({
    method: 'GET',
    path: '/volumes/by-name/{name}',
    tags: ['volumes'],
    summary: 'Get volume details by name',
    successDescription: 'Volume details',
  })
  .input(type({ name: type('string') }))
  .output(VolumeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
