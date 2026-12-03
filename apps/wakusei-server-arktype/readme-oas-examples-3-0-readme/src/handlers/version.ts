import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ versionId: type('string') }))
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
    type({
      versionId: type('string'),
      version: type('string').describe('Semantic Version'),
      'codename?': type('string').describe('Dubbed name of version.'),
      from: type('string').describe('Semantic Version to use as the base fork.'),
      'is_stable?': type('boolean').describe('Should this be the **main** version?'),
      'is_beta?': type('boolean'),
      'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
      'is_deprecated?': type('boolean').describe(
        'Should this be deprecated? Only allowed in PUT operations.',
      ),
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
  .input(type({ versionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
