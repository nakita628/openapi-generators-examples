import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      catalog_name: v.string(),
      schema_name: v.string(),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(10000),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      name: v.string(),
      include_browse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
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
  .input(v.object({ name: v.string() }))
  .output(v.any())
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
    v.object({
      name: v.string(),
      owner: v.optional(
        v.pipe(
          v.string(),
          v.description('Username of the new owner. The user must already exist.'),
        ),
      ),
      comment: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The comment attached to the volume'),
        ),
      ),
      new_name: v.optional(v.pipe(v.string(), v.description('New name for the volume.'))),
    }),
  )
  .output(VolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
