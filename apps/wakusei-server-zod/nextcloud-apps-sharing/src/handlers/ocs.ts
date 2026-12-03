import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../components'

export const getOcsV2PhpAppsSharingApiV1Recipients = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/sharing/api/v1/recipients',
    tags: ['api_v1'],
    summary: 'Search for recipients that can be added to a share.',
    successDescription: 'Recipients returned',
  })
  .input(
    z.object({
      'filterRecipientTypeClasses[]': z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1)),
            )
            .nullable(),
        )
        .exactOptional(),
      query: z.string(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      id: z.string().nullable().default(null).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RecipientSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSharingApiV1Secret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/sharing/api/v1/secret',
    tags: ['api_v1'],
    summary: 'Generate a new secret.',
    successDescription: 'Generated secret returned',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSharingApiV1Share = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/sharing/api/v1/share',
    tags: ['api_v1'],
    summary: 'Create a new share.',
    successStatus: 201,
    successDescription: 'Share created successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdState = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/state',
    tags: ['api_v1'],
    summary: 'Update the state of a share.',
    successDescription: 'Share state updated successfully',
  })
  .input(z.object({ id: z.string(), state: StateSchema }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/user-status',
    tags: ['api_v1'],
    summary: 'Update the user status for a share.',
    successDescription: 'User status for share updated successfully',
  })
  .input(z.object({ id: z.string(), userStatus: UserStatusSchema }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSharingApiV1ShareIdSource = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/source',
    tags: ['api_v1'],
    summary: 'Add a new source to a share.',
    successDescription: 'Share source added successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1).meta({ description: 'Type class of the source' }),
      value: z.string().min(1).meta({ description: 'Value of the source' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSharingApiV1ShareIdSource = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/source',
    tags: ['api_v1'],
    summary: 'Remove an existing source from a share.',
    successDescription: 'Share source removed successfully',
  })
  .input(z.object({ id: z.string(), class: z.string().min(1), value: z.string().min(1) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSharingApiV1ShareIdRecipient = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient',
    tags: ['api_v1'],
    summary: 'Add a new recipient to a share.',
    successDescription: 'Share recipient added successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
      value: z.string().min(1).meta({ description: 'Value of the recipient' }),
      instance: z
        .string()
        .min(1)
        .nullable()
        .meta({ description: 'Instance of the recipient' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSharingApiV1ShareIdRecipient = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient',
    tags: ['api_v1'],
    summary: 'Remove an existing recipient from a share.',
    successDescription: 'Share recipient removed successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1),
      value: z.string().min(1),
      instance: z.string().min(1).nullable().exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecret = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient/secret',
    tags: ['api_v1'],
    summary: 'Update the secret of a recipient.',
    successDescription: 'Share recipient secret updated successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
      value: z.string().min(1).meta({ description: 'Value of the recipient' }),
      instance: z
        .string()
        .min(1)
        .nullable()
        .meta({ description: 'Instance of the recipient' })
        .exactOptional(),
      secret: z.string().min(1).meta({ description: 'Secret of the recipient' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdProperty = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/property',
    tags: ['api_v1'],
    summary: 'Update a property of a share.',
    successDescription: 'Share property updated successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1).meta({ description: 'Type class of the property' }),
      value: z.string().nullable().meta({ description: 'Value of the property' }).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdPermission = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/permission',
    tags: ['api_v1'],
    summary: 'Update a permission of a share.',
    successDescription: 'Share permission updated successfully',
  })
  .input(
    z.object({
      id: z.string(),
      class: z.string().min(1).meta({ description: 'Type class of the permission' }),
      enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermission = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient/permission',
    tags: ['api_v1'],
    summary: 'Update a permission for a recipient of a share.',
    successDescription: 'Share recipient permission updated successfully',
  })
  .input(
    z.object({
      id: z.string(),
      recipientClass: z.string().min(1).meta({ description: 'Type class of the recipient' }),
      recipientValue: z.string().min(1).meta({ description: 'Value of the recipient' }),
      recipientInstance: z
        .string()
        .min(1)
        .nullable()
        .meta({ description: 'Instance of the recipient' })
        .exactOptional(),
      permissionClass: z.string().min(1).meta({ description: 'Type class of the permission' }),
      enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdPermissionPreset = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/permission/preset',
    tags: ['api_v1'],
    summary: 'Select a permission preset for a share.',
    successDescription: 'Share permission preset selected successfully',
  })
  .input(
    z.object({
      id: z.string(),
      permissionPresetClass: z
        .string()
        .min(1)
        .meta({ description: 'New permission preset of the share' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSharingApiV1ShareId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}',
    tags: ['api_v1'],
    summary: 'Get a share.',
    successDescription: 'Share returned',
  })
  .input(
    z.object({
      id: z.string(),
      secret: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'Secret of the share' })
        .exactOptional(),
      arguments: z
        .record(z.string(), z.object({}))
        .default({})
        .meta({ description: 'Arguments for accessing the share' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSharingApiV1ShareId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}',
    tags: ['api_v1'],
    summary: 'Delete a share.',
    successStatus: 204,
    successDescription: 'Share deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSharingApiV1Shares = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/sharing/api/v1/shares',
    tags: ['api_v1'],
    summary: 'Get multiple shares.',
    successDescription: 'Shares returned',
  })
  .input(
    z.object({
      filterSourceTypeClass: z.string().min(1).nullable().exactOptional(),
      filterSourceTypeValue: z.string().min(1).nullable().exactOptional(),
      filterState: z
        .preprocess((val) => (val === 'null' ? null : val), StateSchema.nullable())
        .exactOptional(),
      filterUserStatus: z
        .preprocess((val) => (val === 'null' ? null : val), UserStatusSchema.nullable())
        .exactOptional(),
      lastShareID: z.string().nullable().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
