import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(AdminSchema).array())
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
  .input(type({ username: type('string') }))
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
    type({
      username: type('string'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'status?': type('0 | 1').describe(
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      ),
      'description?': type('string').describe(
        'optional description, for example the admin full name',
      ),
      'password?': type('string').describe(
        'Admin password. For security reasons this field is omitted when you search/get admins',
      ),
      'email?': type('string.email'),
      'permissions?': type(AdminPermissionsSchema).array(),
      'filters?': AdminFiltersSchema,
      'additional_info?': type('string').describe('Free form text field'),
      'groups?': type(AdminGroupMappingSchema)
        .array()
        .describe(
          'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
        ),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
        ),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'last_login?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
        ),
      'role?': type('string').describe(
        'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
      ),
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
  .input(type({ username: type('string') }))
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
  .input(type({ username: type('string') }))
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
  .input(type({ username: type('string') }))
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
  .input(type({ username: type('string'), 'code?': type('string'), 'password?': type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
