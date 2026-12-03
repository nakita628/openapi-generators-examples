import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'query?': type('string'),
      'extension_object_id?': type('string'),
      'extension_schema_id?': type('string'),
      'include[]?': type("'extension_objects' | 'extension_schemas'"),
    }),
  )
  .output(type(PaginationSchema).and(type({ extensions: type(ExtensionSchema).array() })))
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
  .input(type({ extension: ExtensionSchema }))
  .output(type({ extension: ExtensionSchema }))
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
    type({
      id: type('string'),
      'include[]?': type("'extension_schemas' | 'extension_objects' | 'temporarily_disabled'"),
    }),
  )
  .output(type({ extension: ExtensionSchema }))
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
  .input(type({ id: type('string'), extension: ExtensionSchema }))
  .output(type({ extension: ExtensionSchema }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(type({ extension: ExtensionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
