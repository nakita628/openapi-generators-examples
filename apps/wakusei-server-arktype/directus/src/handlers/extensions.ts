import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExtensionsSchema } from '../components'

export const getExtensions = os
  .route({
    method: 'GET',
    path: '/extensions',
    tags: ['Extensions'],
    summary: 'List Extensions',
    description: 'List the installed extensions and their configuration in the project.',
    successDescription: 'Successful request',
  })
  .output(type({ 'data?': type(ExtensionsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtensionsName = os
  .route({
    method: 'PATCH',
    path: '/extensions/{name}',
    tags: ['Extensions'],
    summary: 'Update an Extension',
    description: 'Update an existing extension.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      name: type('string'),
      'meta?': type({
        'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
      }).describe(
        'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      ),
    }),
  )
  .output(type({ 'data?': ExtensionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtensionsBundleName = os
  .route({
    method: 'PATCH',
    path: '/extensions/{bundle}/{name}',
    tags: ['Extensions'],
    summary: 'Update an Extension',
    description: 'Update an existing extension.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      bundle: type('string'),
      name: type('string'),
      'meta?': type({
        'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
      }).describe(
        'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
      ),
    }),
  )
  .output(type({ 'data?': ExtensionsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
