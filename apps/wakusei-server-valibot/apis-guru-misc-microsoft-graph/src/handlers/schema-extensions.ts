import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphSchemaExtensionSchema } from '../components'

export const getSchemaExtensions = os
  .route({
    method: 'GET',
    path: '/schemaExtensions',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'List schemaExtensions',
    description:
      'Get a list of schemaExtension objects in your tenant. The schema extensions can be `InDevelopment`, `Available`, or `Deprecated` and includes schema extensions:\n+ Created by any apps you own in the current tenant.\n+ Owned by other apps that are marked as `Available`.\n+ Created by other developers from other tenants and marked as `Available`. This is different from other APIs that only return tenant-specific data. Extension data created based on schema extension definitions is tenant-specific and can only be accessed by apps explicitly granted permission. ',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'owner',
              'owner desc',
              'properties',
              'properties desc',
              'status',
              'status desc',
              'targetTypes',
              'targetTypes desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemaExtensions = os
  .route({
    method: 'POST',
    path: '/schemaExtensions',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'Create schemaExtension',
    description:
      'Create a new schemaExtension definition and its associated schema extension property to extend a supporting resource type. Schema extensions let you add strongly-typed custom data to a resource. The app that creates a schema extension is the owner app. Depending on the \nstate of the extension, the owner app, and only the owner app, may update or delete the extension.  See examples of how to define a schema extension that describes a training course, \nuse the schema extension definition to create a new group with training course data, and \nadd training course data to an existing group.',
    successStatus: 201,
  })
  .input(MicrosoftGraphSchemaExtensionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaExtensionsCount = os
  .route({
    method: 'GET',
    path: '/schemaExtensions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaExtensionsSchemaExtensionId = os
  .route({
    method: 'GET',
    path: '/schemaExtensions/{schemaExtension-id}',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'Get schemaExtension',
  })
  .input(
    v.object({
      'schemaExtension-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchemaExtensionsSchemaExtensionId = os
  .route({
    method: 'DELETE',
    path: '/schemaExtensions/{schemaExtension-id}',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'Delete schemaExtension',
    description:
      'Delete the definition of a schema extension. Only the app that created the schema extension (owner app) can delete the schema extension definition, and only when the extension is in the `InDevelopment` state. Deleting a schema extension definition does not affect accessing custom data that has been added to resource instances based on that definition.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'schemaExtension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSchemaExtensionsSchemaExtensionId = os
  .route({
    method: 'PATCH',
    path: '/schemaExtensions/{schemaExtension-id}',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'Update schemaExtension',
    description:
      "Update properties in the definition of the specified schemaExtension. Additive updates to the extension can only be made when the extension is in the `InDevelopment` or `Available` status. This means custom properties or target resource types cannot be removed from the definition, but new custom properties can be added and the description of the extension changed. The update applies to all the resources that are included in the **targetTypes** property of the extension. These resources are among the supporting resource types. For delegated flows, the signed-in user can update a schema extension as long as the **owner** property of the extension is set to the **appId** of an application the signed-in user owns. That application can be the one that initially created the extension, or some other application owned by the signed-in user.  This criteria for the **owner** property allows a signed-in user to make updates through other applications they don't own, such as Microsoft Graph Explorer. When using Graph Explorer to update a **schemaExtension** resource, include the **owner** property in the PATCH request body. For more information, see the Extensions section in Known issues with Microsoft Graph.",
  })
  .input(v.object({ 'schemaExtension-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
