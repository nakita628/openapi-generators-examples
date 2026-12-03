import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  VolumeInfoSchema,
} from '../components'

export const getVolumes = os
  .route({
    method: 'GET',
    path: '/volumes',
    tags: ['Volumes'],
    summary: 'List Volumes',
    description:
      'Gets an array of available volumes under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The volume list was successfully retrieved',
  })
  .input(
    z.object({
      catalog_name: z.string(),
      schema_name: z.string(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(10000),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ListVolumesResponseContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVolumes = os
  .route({
    method: 'POST',
    path: '/volumes',
    tags: ['Volumes'],
    summary: 'Create a Volume',
    description: 'Creates a new volume.\n',
    successDescription: 'Successfully created the volume',
  })
  .input(CreateVolumeRequestContentSchema)
  .output(VolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVolumesName = os
  .route({
    method: 'GET',
    path: '/volumes/{name}',
    tags: ['Volumes'],
    summary: 'Get a Volume',
    description: 'Gets a volume for a specific catalog and schema.\n',
    successDescription: 'Successfully retrieved the properties of the volume',
  })
  .input(
    z.object({ name: z.string(), include_browse: z.stringbool().default(false).exactOptional() }),
  )
  .output(VolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVolumesName = os
  .route({
    method: 'DELETE',
    path: '/volumes/{name}',
    tags: ['Volumes'],
    summary: 'Delete a Volume',
    description: 'Deletes a volume from the specified parent catalog and schema.\n',
    successDescription: 'Successfully deleted the volume',
  })
  .input(z.object({ name: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVolumesName = os
  .route({
    method: 'PATCH',
    path: '/volumes/{name}',
    tags: ['Volumes'],
    summary: 'Update a Volume',
    description:
      "Updates the specified volume under the specified parent catalog and schema.\n\nYou can update the volume's name, comment, or owner.\n",
    successDescription: 'Successfully updated the properties of the volume',
  })
  .input(
    z.object({
      name: z.string(),
      owner: z
        .string()
        .meta({ description: 'Username of the new owner. The user must already exist.' })
        .exactOptional(),
      comment: z
        .string()
        .min(1)
        .max(65536)
        .meta({ description: 'The comment attached to the volume' })
        .exactOptional(),
      new_name: z.string().meta({ description: 'New name for the volume.' }).exactOptional(),
    }),
  )
  .output(VolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
