import { os } from '@orpc/server'
import * as z from 'zod'
import { VersionSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['Version'],
    summary: 'Get versions',
    description: 'Retrieve a list of versions associated with a project API key.',
    successDescription: 'A list of versions.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersion = os
  .route({
    method: 'POST',
    path: '/version',
    tags: ['Version'],
    summary: 'Create version',
    description: 'Create a new version.',
    successDescription: 'The version was successfully created.',
  })
  .input(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionVersionId = os
  .route({
    method: 'GET',
    path: '/version/{versionId}',
    tags: ['Version'],
    summary: 'Get version',
    description: 'Returns the version with this version ID.',
    successDescription: 'The version exists and has been returned.',
  })
  .input(z.object({ versionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVersionVersionId = os
  .route({
    method: 'PUT',
    path: '/version/{versionId}',
    tags: ['Version'],
    summary: 'Update version',
    description: 'Update an existing version.',
    successDescription: 'The version was successfully updated.',
  })
  .input(
    z.object({
      versionId: z.string(),
      version: z.string().meta({ description: 'Semantic Version' }),
      codename: z.string().meta({ description: 'Dubbed name of version.' }).exactOptional(),
      from: z.string().meta({ description: 'Semantic Version to use as the base fork.' }),
      is_stable: z
        .boolean()
        .meta({ description: 'Should this be the **main** version?' })
        .exactOptional(),
      is_beta: z.boolean().default(true).exactOptional(),
      is_hidden: z
        .boolean()
        .meta({ description: 'Should this be publically accessible?' })
        .exactOptional(),
      is_deprecated: z
        .boolean()
        .meta({ description: 'Should this be deprecated? Only allowed in PUT operations.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionVersionId = os
  .route({
    method: 'DELETE',
    path: '/version/{versionId}',
    tags: ['Version'],
    summary: 'Delete version',
    description: 'Delete a version',
    successDescription: 'The version was successfully deleted.',
  })
  .input(z.object({ versionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
