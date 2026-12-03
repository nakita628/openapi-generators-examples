import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ data: z.array(ExtensionsSchema).exactOptional() }))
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
    z.object({
      name: z.string(),
      meta: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
            .exactOptional(),
        })
        .meta({
          description:
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExtensionsSchema.exactOptional() }))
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
    z.object({
      bundle: z.string(),
      name: z.string(),
      meta: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
            .exactOptional(),
        })
        .meta({
          description:
            'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ExtensionsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
