import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filterRecipientTypeClasses[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.minCodePoints(1))),
            ),
          ),
        ),
      ),
      query: v.string(),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '10',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      ),
      id: v.optional(v.optional(v.nullable(v.string()), null)),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RecipientSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSharingApiV1Secret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/sharing/api/v1/secret',
    tags: ['api_v1'],
    summary: 'Generate a new secret.',
    successDescription: 'Generated secret returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }))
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
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdState = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/state',
    tags: ['api_v1'],
    summary: 'Update the state of a share.',
    successDescription: 'Share state updated successfully',
  })
  .input(v.object({ id: v.string(), state: StateSchema }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/user-status',
    tags: ['api_v1'],
    summary: 'Update the user status for a share.',
    successDescription: 'User status for share updated successfully',
  })
  .input(v.object({ id: v.string(), userStatus: UserStatusSchema }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the source'),
      ),
      value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the source')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSharingApiV1ShareIdSource = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/source',
    tags: ['api_v1'],
    summary: 'Remove an existing source from a share.',
    successDescription: 'Share source removed successfully',
  })
  .input(
    v.object({
      id: v.string(),
      class: v.pipe(v.string(), v.minCodePoints(1)),
      value: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the recipient'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Value of the recipient'),
      ),
      instance: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Instance of the recipient'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(v.string(), v.minCodePoints(1)),
      value: v.pipe(v.string(), v.minCodePoints(1)),
      instance: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the recipient'),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Value of the recipient'),
      ),
      instance: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Instance of the recipient'),
        ),
      ),
      secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Secret of the recipient'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the property'),
      ),
      value: v.optional(v.pipe(v.nullable(v.string()), v.description('Value of the property'))),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the permission'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      recipientClass: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the recipient'),
      ),
      recipientValue: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Value of the recipient'),
      ),
      recipientInstance: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('Instance of the recipient'),
        ),
      ),
      permissionClass: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Type class of the permission'),
      ),
      enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      permissionPresetClass: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('New permission preset of the share'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    v.object({
      id: v.string(),
      secret: v.optional(
        v.pipe(v.optional(v.nullable(v.string()), null), v.description('Secret of the share')),
      ),
      arguments: v.optional(
        v.pipe(
          v.optional(v.record(v.string(), v.object({})), {}),
          v.description('Arguments for accessing the share'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      filterSourceTypeClass: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      filterSourceTypeValue: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
      filterState: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(StateSchema),
        ),
      ),
      filterUserStatus: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(UserStatusSchema),
        ),
      ),
      lastShareID: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '100',
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
