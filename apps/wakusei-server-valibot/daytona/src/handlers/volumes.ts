import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      includeDeleted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(VolumeDtoSchema))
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
  .input(v.object({ volumeId: v.string() }))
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
  .input(v.object({ volumeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesByNameName = os
  .route({
    method: 'GET',
    path: '/volumes/by-name/{name}',
    tags: ['volumes'],
    summary: 'Get volume details by name',
    successDescription: 'Volume details',
  })
  .input(v.object({ name: v.string() }))
  .output(VolumeDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
