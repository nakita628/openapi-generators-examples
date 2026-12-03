import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilesSchema, MetadataSchema, RolesSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List Users',
    description: 'List the users.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'aggregate?': type({
        'count?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'countDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sum?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sumDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avg?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avgDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'min?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'max?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
      'groupBy?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'deep?': type({}),
      'alias?': type({}),
      'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'total_count' | 'filter_count'").array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(type({ 'data?': type(UsersSchema).array(), 'meta?': MetadataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a User',
    description: 'Create a new user.',
    successDescription: 'Successful request',
  })
  .input(UsersSchema)
  .output(type({ 'data?': UsersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsers = os
  .route({
    method: 'DELETE',
    path: '/users',
    tags: ['Users'],
    summary: 'Delete Multiple Users',
    description: 'Delete multiple existing users.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsers = os
  .route({
    method: 'PATCH',
    path: '/users',
    tags: ['Users'],
    summary: 'Update Multiple Users',
    description: 'Update multiple users at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'data?': UsersSchema,
      'keys?': type('string[]'),
    }),
  )
  .output(type({ 'data?': type(UsersSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Retrieve a User',
    description: 'Retrieve a single user by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': UsersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Delete a User',
    description: 'Delete an existing user',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({
    method: 'PATCH',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Update a User',
    description: 'Update an existing user',
    successDescription: 'Successful request',
  })
  .input(
    type({
      id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'first_name?': type('string').describe('First name of the user.'),
      'last_name?': type('string').describe('Last name of the user.'),
      'email?': type('string.email').describe('Unique email address for the user.'),
      'password?': type('string').describe('Password of the user.'),
      'location?': type('string | null').describe("The user's location."),
      'title?': type('string | null').describe("The user's title."),
      'description?': type('string | null').describe("The user's description."),
      'tags?': type('string[] | null').describe("The user's tags."),
      'avatar?': type(type('string').or(FilesSchema)).or('null').describe("The user's avatar."),
      'language?': type('string').describe("The user's language used in Directus."),
      'theme?': type("'light' | 'dark' | 'auto'").describe('What theme the user is using.'),
      'tfa_secret?': type('string | null').describe(
        "The 2FA secret string that's used to generate one time passwords.",
      ),
      'status?': type("'active' | 'invited' | 'draft' | 'suspended' | 'deleted'").describe(
        'Status of the user.',
      ),
      'role?': type('string')
        .or(RolesSchema)
        .describe('Unique identifier of the role of this user.'),
      'token?': type('string | null').describe('Static token for the user.'),
      'last_access?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When this user used the API last.'),
      'last_page?': type('string | null').describe('Last page that the user was on.'),
    }),
  )
  .output(type({ 'data?': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdTfaDisable = os
  .route({
    method: 'POST',
    path: '/users/{id}/tfa/disable',
    tags: ['Users'],
    summary: 'Disable 2FA for User',
    description: 'Disables two-factor authentication for a specific user. Requires admin access.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInvite = os
  .route({
    method: 'POST',
    path: '/users/invite',
    tags: ['Users'],
    summary: 'Invite User(s)',
    description:
      'Invites one or more users to this project. It creates a user with an invited status, and then sends an email to the user with instructions on how to activate their account.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      'email?': type('string').describe(
        'Email address or array of email addresses of the to-be-invited user(s).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersInviteAccept = os
  .route({
    method: 'POST',
    path: '/users/invite/accept',
    tags: ['Users'],
    summary: 'Accept User Invite',
    description: 'Accepts and enables an invited user using a JWT invitation token.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      'token?': type('string').describe('Accept invite token.'),
      'password?': type('string').describe('Password of the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Retrieve Current User',
    description: 'Retrieve the currently authenticated user.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': UsersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMe = os
  .route({
    method: 'PATCH',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Update Current User',
    description: 'Update the currently authenticated user.',
    successDescription: 'Successful request',
  })
  .output(type({ 'data?': UsersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeTfaDisable = os
  .route({
    method: 'POST',
    path: '/users/me/tfa/disable',
    tags: ['Users'],
    summary: 'Disable 2FA',
    description: 'Disables two-factor authentication for the currently authenticated user.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeTfaEnable = os
  .route({
    method: 'POST',
    path: '/users/me/tfa/enable',
    tags: ['Users'],
    summary: 'Enable 2FA',
    description: 'Enables two-factor authentication for the currently authenticated user.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      secret: type('string').describe('The secret from the tfa/generate endpoint.'),
      otp: type('string').describe("One-time-password from the user's authenticator app."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMeTfaGenerate = os
  .route({
    method: 'POST',
    path: '/users/me/tfa/generate',
    tags: ['Users'],
    summary: 'Generate 2FA Secret',
    description: 'Generates a TOTP secret and OTPauth URI for the currently authenticated user.',
    successDescription: 'Successful request',
  })
  .input(
    type({
      'password?': type('string').describe(
        "The user's current password. Required when using the default authentication provider.",
      ),
    }),
  )
  .output(
    type({
      'data?': type({
        'secret?': type('string').describe(
          'Base32-encoded TOTP secret to store in the authenticator app.',
        ),
        'otpauth_url?': type('string').describe('OTPauth URI for QR code generation.'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersMeTrackPage = os
  .route({
    method: 'PATCH',
    path: '/users/me/track/page',
    tags: ['Users'],
    summary: 'Update Last Page',
    description:
      'Updates the last used page field of the currently authenticated user. This is used internally to be able to open the Directus admin app from the last page you used.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ 'last_page?': type('string').describe('Path of the page you used last.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersRegister = os
  .route({
    method: 'POST',
    path: '/users/register',
    tags: ['Users'],
    summary: 'Register a New User',
    description: 'Register a new user with the configured self-registration settings.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      email: type('string.email').describe('Email address of the new user.'),
      password: type('string').describe('Password for the new user.'),
      'first_name?': type('string').describe('First name of the new user.'),
      'last_name?': type('string').describe('Last name of the new user.'),
      'verification_url?': type('string.url').describe(
        'Custom URL for the email verification link.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersRegisterVerifyEmail = os
  .route({
    method: 'GET',
    path: '/users/register/verify-email',
    tags: ['Users'],
    summary: 'Verify Registration Email',
    description:
      'Verifies the email address for a newly registered user via the token from the verification email.',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
