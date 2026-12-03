import { os } from '@orpc/server'
import * as z from 'zod'
import { ExtensionSchema, PaginationSchema } from '../components'

export const getExtensions = os
  .route({
    method: 'GET',
    path: '/extensions',
    tags: ['Extensions'],
    summary: 'List extensions',
    description:
      'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
    successDescription: 'A paginated array of extensions.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      extension_object_id: z.string().exactOptional(),
      extension_schema_id: z.string().exactOptional(),
      'include[]': z.enum(['extension_objects', 'extension_schemas']).exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ extensions: z.array(ExtensionSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensions = os
  .route({
    method: 'POST',
    path: '/extensions',
    tags: ['Extensions'],
    summary: 'Create an extension',
    description:
      'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
    successStatus: 201,
    successDescription: 'The extension that was created',
  })
  .input(z.object({ extension: ExtensionSchema }))
  .output(z.object({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtensionsId = os
  .route({
    method: 'GET',
    path: '/extensions/{id}',
    tags: ['Extensions'],
    summary: 'Get an extension',
    description:
      'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
    successDescription: 'The extension that was requested.',
  })
  .input(
    z.object({
      id: z.string(),
      'include[]': z
        .enum(['extension_schemas', 'extension_objects', 'temporarily_disabled'])
        .exactOptional(),
    }),
  )
  .output(z.object({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtensionsId = os
  .route({
    method: 'PUT',
    path: '/extensions/{id}',
    tags: ['Extensions'],
    summary: 'Update an extension',
    description:
      'Update an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
    successDescription: 'The extension that was updated.',
  })
  .input(z.object({ id: z.string(), extension: ExtensionSchema }))
  .output(z.object({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtensionsId = os
  .route({
    method: 'DELETE',
    path: '/extensions/{id}',
    tags: ['Extensions'],
    summary: 'Delete an extension',
    description:
      "Delete an existing extension.\n\nOnce the extension is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n",
    successStatus: 204,
    successDescription: 'The extension was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtensionsIdEnable = os
  .route({
    method: 'POST',
    path: '/extensions/{id}/enable',
    tags: ['Extensions'],
    summary: 'Enable an extension',
    description:
      'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
    successDescription: 'The extension that was successfully enabled.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
