import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdminFiltersSchema,
  AdminGroupMappingSchema,
  AdminPermissionsSchema,
  AdminSchema,
  ApiResponseSchema,
} from '../components'

export const getAdmins = os
  .route({
    method: 'GET',
    path: '/admins',
    tags: ['admins'],
    summary: 'Get admins',
    description:
      'Returns an array with one or more admins. For security reasons hashed passwords are omitted in the response',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(AdminSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdmins = os
  .route({
    method: 'POST',
    path: '/admins',
    tags: ['admins'],
    summary: 'Add admin',
    description:
      'Adds a new admin. Recovery codes and TOTP configuration cannot be set using this API: each admin must use the specific APIs',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(AdminSchema)
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminsUsername = os
  .route({
    method: 'GET',
    path: '/admins/{username}',
    tags: ['admins'],
    summary: 'Find admins by username',
    description:
      'Returns the admin with the given username, if it exists. For security reasons the hashed password is omitted in the response',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminsUsername = os
  .route({
    method: 'PUT',
    path: '/admins/{username}',
    tags: ['admins'],
    summary: 'Update admin',
    description:
      'Updates an existing admin. Recovery codes and TOTP configuration cannot be set/updated using this API: each admin must use the specific APIs. You are not allowed to update the admin impersonated using an API key',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      username: z.string(),
      id: z.int32().min(1).exactOptional(),
      status: z
        .union([z.literal(0), z.literal(1)])
        .meta({
          description:
            'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'optional description, for example the admin full name' })
        .exactOptional(),
      password: z
        .string()
        .meta({
          description:
            'Admin password. For security reasons this field is omitted when you search/get admins',
        })
        .exactOptional(),
      email: z.email().exactOptional(),
      permissions: z.array(AdminPermissionsSchema).exactOptional(),
      filters: AdminFiltersSchema.exactOptional(),
      additional_info: z.string().meta({ description: 'Free form text field' }).exactOptional(),
      groups: z
        .array(AdminGroupMappingSchema)
        .meta({
          description:
            'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
        })
        .exactOptional(),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
        })
        .exactOptional(),
      updated_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'last update time as unix timestamp in milliseconds' })
        .exactOptional(),
      last_login: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        })
        .exactOptional(),
      role: z
        .string()
        .meta({
          description:
            'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
        })
        .exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminsUsername = os
  .route({
    method: 'DELETE',
    path: '/admins/{username}',
    tags: ['admins'],
    summary: 'Delete admin',
    description: 'Deletes an existing admin',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminsUsername2faDisable = os
  .route({
    method: 'PUT',
    path: '/admins/{username}/2fa/disable',
    tags: ['admins'],
    summary: 'Disable second factor authentication',
    description:
      'Disables second factor authentication for the given admin. This API must be used if the admin loses access to their second factor auth device and has no recovery codes',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminsUsernameForgotPassword = os
  .route({
    method: 'POST',
    path: '/admins/{username}/forgot-password',
    tags: ['admins'],
    summary: 'Send a password reset code by email',
    description:
      'You must set up an SMTP server. SFTPGo will send a code via email to reset the password if the specified admin exists and has a valid email address. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing admins',
    successDescription: 'successful operation',
  })
  .input(z.object({ username: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminsUsernameResetPassword = os
  .route({
    method: 'POST',
    path: '/admins/{username}/reset-password',
    tags: ['admins'],
    summary: 'Reset the password',
    description: 'Set a new password using the code received via email',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      username: z.string(),
      code: z.string().exactOptional(),
      password: z.string().exactOptional(),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
