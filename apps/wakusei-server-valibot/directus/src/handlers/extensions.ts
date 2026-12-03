import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: v.array(ExtensionsSchema) })))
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
    v.object({
      name: v.string(),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether or not the extension is enabled.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description(
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ExtensionsSchema })))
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
    v.object({
      bundle: v.string(),
      name: v.string(),
      meta: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether or not the extension is enabled.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description(
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ExtensionsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
