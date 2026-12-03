import { os } from '@orpc/server'
import * as v from 'valibot'
import { VersionSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['Version'],
    summary: 'Get versions',
    description: 'Retrieve a list of versions associated with a project API key',
    successDescription: 'JSON list of versions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersion = os
  .route({
    method: 'POST',
    path: '/version',
    tags: ['Version'],
    summary: 'Create version',
    description: 'Create a new version',
    successDescription: 'The model was successfully created and associated with the target project',
  })
  .input(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionVersionId = os
  .route({
    method: 'GET',
    path: '/version/{versionId}',
    tags: ['Version'],
    summary: 'Get version',
    description: 'Returns the version with this version ID',
    successDescription: 'JSON version model',
  })
  .input(v.object({ versionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVersionVersionId = os
  .route({
    method: 'PUT',
    path: '/version/{versionId}',
    tags: ['Version'],
    summary: 'Update version',
    description: 'Update an existing version',
    successDescription: 'The target version was successfully updated',
  })
  .input(
    v.object({
      versionId: v.string(),
      codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version'))),
      from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork')),
      is_beta: v.optional(v.optional(v.boolean(), true)),
      is_deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Should this be deprecated? Only allowed in PUT operations'),
        ),
      ),
      is_hidden: v.optional(
        v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
      ),
      is_stable: v.optional(
        v.pipe(v.boolean(), v.description('Should this be the **main** version')),
      ),
      version: v.pipe(v.string(), v.description('Semantic Version')),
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
    successDescription: 'The target version was successfully deleted',
  })
  .input(v.object({ versionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
