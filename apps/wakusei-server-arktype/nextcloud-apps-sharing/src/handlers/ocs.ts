import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filterRecipientTypeClasses[]?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            ).array(),
          ),
        ).or('null'),
      ),
      query: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id?': type('string | null'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RecipientSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSharingApiV1Secret = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/sharing/api/v1/secret',
    tags: ['api_v1'],
    summary: 'Generate a new secret.',
    successDescription: 'Generated secret returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string' }) }))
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
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdState = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/state',
    tags: ['api_v1'],
    summary: 'Update the state of a share.',
    successDescription: 'Share state updated successfully',
  })
  .input(type({ id: type('string'), state: StateSchema }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSharingApiV1ShareIdUserStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/sharing/api/v1/share/{id}/user-status',
    tags: ['api_v1'],
    summary: 'Update the user status for a share.',
    successDescription: 'User status for share updated successfully',
  })
  .input(type({ id: type('string'), userStatus: UserStatusSchema }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the source'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the source'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'instance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
      secret: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Secret of the recipient'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the property'),
      'value?': type('string | null').describe('Value of the property'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the permission'),
      enabled: type('boolean').describe('Enabled state of the permission'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      recipientClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the recipient'),
      recipientValue: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Value of the recipient'),
      'recipientInstance?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('Instance of the recipient'),
      permissionClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Type class of the permission'),
      enabled: type('boolean').describe('Enabled state of the permission'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      permissionPresetClass: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('New permission preset of the share'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
    type({
      id: type('string'),
      'secret?': type('string | null').describe('Secret of the share'),
      'arguments?': type({ '[string]': type({}) }).describe('Arguments for accessing the share'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: ShareSchema }) }))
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
  .input(type({ id: type('string') }))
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
    type({
      'filterSourceTypeClass?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'filterSourceTypeValue?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).or('null'),
      'filterState?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(StateSchema).or('null'),
      ),
      'filterUserStatus?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(UserStatusSchema).or('null'),
      ),
      'lastShareID?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ShareSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
