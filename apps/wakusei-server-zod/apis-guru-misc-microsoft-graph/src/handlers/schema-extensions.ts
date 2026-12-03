import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaExtensionsSchemaExtensionId = os
  .route({
    method: 'GET',
    path: '/schemaExtensions/{schemaExtension-id}',
    tags: ['schemaExtensions.schemaExtension'],
    summary: 'Get schemaExtension',
  })
  .input(
    z.object({
      'schemaExtension-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'description', 'owner', 'properties', 'status', 'targetTypes']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'schemaExtension-id': z.string() }))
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
  .input(z.object({ 'schemaExtension-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
