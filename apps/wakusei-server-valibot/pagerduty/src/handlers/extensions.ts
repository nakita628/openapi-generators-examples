import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
      extension_object_id: v.optional(v.string()),
      extension_schema_id: v.optional(v.string()),
      'include[]': v.optional(v.picklist(['extension_objects', 'extension_schemas'])),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ extensions: v.array(ExtensionSchema) })]))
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
  .input(v.object({ extension: ExtensionSchema }))
  .output(v.object({ extension: ExtensionSchema }))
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
    v.object({
      id: v.string(),
      'include[]': v.optional(
        v.picklist(['extension_schemas', 'extension_objects', 'temporarily_disabled']),
      ),
    }),
  )
  .output(v.object({ extension: ExtensionSchema }))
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
  .input(v.object({ id: v.string(), extension: ExtensionSchema }))
  .output(v.object({ extension: ExtensionSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
