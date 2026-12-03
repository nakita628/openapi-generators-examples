import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

export const getVolumes = os
  .route({
    method: 'GET',
    path: '/volumes',
    tags: ['volumes'],
    summary: 'List all volumes',
    successDescription: 'List of all volumes',
  })
  .input(z.object({ includeDeleted: z.stringbool().exactOptional() }))
  .output(z.array(VolumeDtoSchema))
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
  .input(z.object({ volumeId: z.string() }))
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
  .input(z.object({ volumeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesByNameName = os
  .route({
    method: 'GET',
    path: '/volumes/by-name/{name}',
    tags: ['volumes'],
    summary: 'Get volume details by name',
    successDescription: 'Volume details',
  })
  .input(z.object({ name: z.string() }))
  .output(VolumeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
