import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      catalog_name: type('string'),
      schema_name: type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 10000',
        ),
      'page_token?': type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      name: type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ name: type('string') }))
  .output(type('unknown'))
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
    type({
      name: type('string'),
      'owner?': type('string').describe('Username of the new owner. The user must already exist.'),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))
        .describe('The comment attached to the volume'),
      'new_name?': type('string').describe('New name for the volume.'),
    }),
  )
  .output(VolumeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
