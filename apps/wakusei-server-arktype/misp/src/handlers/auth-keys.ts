import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuthKeyIdSchema,
  AuthKeySchema,
  DateRestSearchFilterSchema,
  IsReadOnlySchema,
  LimitSearchFilterSchema,
  OrganisationIdSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
} from '../components'

export const getAuthKeys = os
  .route({
    method: 'GET',
    path: '/auth_keys',
    tags: ['AuthKeys'],
    summary: 'Get auth keys',
    successDescription: 'Get auth keys response',
  })
  .output(
    type(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthKeys = os
  .route({
    method: 'POST',
    path: '/auth_keys',
    tags: ['AuthKeys'],
    summary: 'Search auth keys',
    successDescription: 'Get auth keys response',
  })
  .input(
    type({
      'page?': PageSearchFilterSchema,
      'limit?': LimitSearchFilterSchema,
      'id?': AuthKeyIdSchema,
      'uuid?': UUIDSchema,
      'authkey_start?': type('string').describe(
        'Search term matching the first 4 characters of the authkey',
      ),
      'authkey_end?': type('string').describe(
        'Search term matching the last 4 characters of the authkey',
      ),
      'created?': DateRestSearchFilterSchema,
      'expiration?': DateRestSearchFilterSchema,
      'read_only?': IsReadOnlySchema,
      'user_id?': UserIdSchema,
      'comment?': 'string',
      'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
      'last_used?': DateRestSearchFilterSchema,
    }),
  )
  .output(
    type(
      type({
        'AuthKey?': AuthKeySchema,
        'User?': type({ 'id?': UserIdSchema, 'email?': 'string.email' }),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthKeysAddUserId = os
  .route({
    method: 'POST',
    path: '/auth_keys/add/{userId}',
    tags: ['AuthKeys'],
    summary: 'Add auth keys',
    successDescription: 'Auth key response',
  })
  .input(
    type({
      userId: UserIdSchema,
      'uuid?': UUIDSchema,
      'read_only?': IsReadOnlySchema,
      'user_id?': UserIdSchema,
      'comment?': type('string'),
      'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
    }),
  )
  .output(type({ 'AuthKey?': AuthKeySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthKeysViewAuthKeyId = os
  .route({
    method: 'GET',
    path: '/auth_keys/view/{authKeyId}',
    tags: ['AuthKeys'],
    summary: 'View auth key',
    successDescription: 'Auth key response',
  })
  .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'AuthKey?': AuthKeySchema,
      'User?': type({
        'id?': UserIdSchema,
        'org_id?': type(OrganisationIdSchema).or('null'),
        'email?': 'string.email | null',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthKeysEditAuthKeyId = os
  .route({
    method: 'POST',
    path: '/auth_keys/edit/{authKeyId}',
    tags: ['AuthKeys'],
    summary: 'Edit auth key',
    successDescription: 'Auth key response',
  })
  .input(
    type({
      authKeyId: type(AuthKeyIdSchema).or(UUIDSchema),
      'read_only?': IsReadOnlySchema,
      'comment?': type('string'),
      'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
    }),
  )
  .output(
    type({
      'AuthKey?': AuthKeySchema,
      'User?': type({
        'id?': UserIdSchema,
        'org_id?': type(OrganisationIdSchema).or('null'),
        'email?': 'string.email | null',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthKeysDeleteAuthKeyId = os
  .route({
    method: 'DELETE',
    path: '/auth_keys/delete/{authKeyId}',
    tags: ['AuthKeys'],
    summary: 'Delete auth key',
    successDescription: 'Delete auth key response',
  })
  .input(type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
