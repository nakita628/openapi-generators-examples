import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.array(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
          .exactOptional(),
      }),
    ),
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
    z.object({
      page: PageSearchFilterSchema.exactOptional(),
      limit: LimitSearchFilterSchema.exactOptional(),
      id: AuthKeyIdSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      authkey_start: z
        .string()
        .meta({ description: 'Search term matching the first 4 characters of the authkey' })
        .exactOptional(),
      authkey_end: z
        .string()
        .meta({ description: 'Search term matching the last 4 characters of the authkey' })
        .exactOptional(),
      created: DateRestSearchFilterSchema.exactOptional(),
      expiration: DateRestSearchFilterSchema.exactOptional(),
      read_only: IsReadOnlySchema.exactOptional(),
      user_id: UserIdSchema.exactOptional(),
      comment: z.string().exactOptional(),
      allowed_ips: z
        .string()
        .meta({
          description: 'Stringified JSON array of the IP addresses.',
          examples: ['["127.0.0.1","127.0.0.2"]'],
        })
        .exactOptional(),
      last_used: DateRestSearchFilterSchema.exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        AuthKey: AuthKeySchema.exactOptional(),
        User: z
          .object({ id: UserIdSchema.exactOptional(), email: z.email().exactOptional() })
          .exactOptional(),
      }),
    ),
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
    z.object({
      userId: UserIdSchema,
      uuid: UUIDSchema.exactOptional(),
      read_only: IsReadOnlySchema.exactOptional(),
      user_id: UserIdSchema.exactOptional(),
      comment: z.string().exactOptional(),
      allowed_ips: z
        .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
        .nullable()
        .exactOptional(),
    }),
  )
  .output(z.object({ AuthKey: AuthKeySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthKeysViewAuthKeyId = os
  .route({
    method: 'GET',
    path: '/auth_keys/view/{authKeyId}',
    tags: ['AuthKeys'],
    summary: 'View auth key',
    successDescription: 'Auth key response',
  })
  .input(z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      AuthKey: AuthKeySchema.exactOptional(),
      User: z
        .object({
          id: UserIdSchema.exactOptional(),
          org_id: OrganisationIdSchema.nullable().exactOptional(),
          email: z.email().nullable().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]),
      read_only: IsReadOnlySchema.exactOptional(),
      comment: z.string().exactOptional(),
      allowed_ips: z
        .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
        .nullable()
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      AuthKey: AuthKeySchema.exactOptional(),
      User: z
        .object({
          id: UserIdSchema.exactOptional(),
          org_id: OrganisationIdSchema.nullable().exactOptional(),
          email: z.email().nullable().exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['AuthKey deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['AuthKey deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/auth_keys/delete/1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
