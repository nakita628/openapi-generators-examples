import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      aggregate: z
        .object({
          count: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          countDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sum: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sumDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avg: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avgDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          min: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          max: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
        })
        .exactOptional(),
      groupBy: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      deep: z.object({}).exactOptional(),
      alias: z.object({}).exactOptional(),
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      backlink: z.stringbool().default(true).exactOptional(),
      meta: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['total_count', 'filter_count'])),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: z.array(UsersSchema).exactOptional(), meta: MetadataSchema.exactOptional() }),
  )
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
  .output(z.object({ data: UsersSchema.exactOptional() }))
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      data: UsersSchema.exactOptional(),
      keys: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(UsersSchema).exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UsersSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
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
    z.object({
      id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      first_name: z
        .string()
        .meta({ description: 'First name of the user.', examples: ['Admin'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ description: 'Last name of the user.', examples: ['User'] })
        .exactOptional(),
      email: z
        .email()
        .meta({
          description: 'Unique email address for the user.',
          examples: ['admin@example.com'],
        })
        .exactOptional(),
      password: z.string().meta({ description: 'Password of the user.' }).exactOptional(),
      location: z
        .string()
        .nullable()
        .meta({ description: "The user's location.", examples: [null] })
        .exactOptional(),
      title: z
        .string()
        .nullable()
        .meta({ description: "The user's title.", examples: [null] })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({ description: "The user's description.", examples: [null] })
        .exactOptional(),
      tags: z
        .array(z.string())
        .nullable()
        .meta({ description: "The user's tags.", examples: [null] })
        .exactOptional(),
      avatar: z
        .xor([z.string(), FilesSchema])
        .nullable()
        .meta({ description: "The user's avatar.", examples: [null] })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: "The user's language used in Directus.", examples: ['en-US'] })
        .exactOptional(),
      theme: z
        .enum(['light', 'dark', 'auto'])
        .meta({ description: 'What theme the user is using.', examples: ['auto'] })
        .exactOptional(),
      tfa_secret: z
        .string()
        .nullable()
        .meta({
          description: "The 2FA secret string that's used to generate one time passwords.",
          examples: [null],
        })
        .exactOptional(),
      status: z
        .enum(['active', 'invited', 'draft', 'suspended', 'deleted'])
        .meta({ description: 'Status of the user.', examples: ['active'] })
        .exactOptional(),
      role: z
        .xor([z.string(), RolesSchema])
        .meta({
          description: 'Unique identifier of the role of this user.',
          examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
        })
        .exactOptional(),
      token: z
        .string()
        .nullable()
        .meta({ description: 'Static token for the user.' })
        .exactOptional(),
      last_access: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'When this user used the API last.',
          examples: ['2020-05-31T14:32:37Z'],
        })
        .exactOptional(),
      last_page: z
        .string()
        .nullable()
        .meta({
          description: 'Last page that the user was on.',
          examples: ['/my-project/settings/collections/a'],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.object({}).exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }))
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
    z.object({
      email: z
        .string()
        .meta({
          description: 'Email address or array of email addresses of the to-be-invited user(s).',
        })
        .exactOptional(),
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
    z.object({
      token: z
        .string()
        .meta({ description: 'Accept invite token.', examples: ['eyJh...KmUk'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'Password of the user.', examples: ['d1r3ctu5'] })
        .exactOptional(),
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: UsersSchema.exactOptional() }))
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
  .output(z.object({ data: UsersSchema.exactOptional() }))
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
    z.object({
      secret: z
        .string()
        .meta({
          description: 'The secret from the tfa/generate endpoint.',
          examples: ['JBSWY3DPEHPK3PXP'],
        }),
      otp: z
        .string()
        .meta({
          description: "One-time-password from the user's authenticator app.",
          examples: ['123456'],
        }),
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
    z.object({
      password: z
        .string()
        .meta({
          description:
            "The user's current password. Required when using the default authentication provider.",
          examples: ['password'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          secret: z
            .string()
            .meta({
              description: 'Base32-encoded TOTP secret to store in the authenticator app.',
              examples: ['JBSWY3DPEHPK3PXP'],
            })
            .exactOptional(),
          otpauth_url: z
            .string()
            .meta({
              description: 'OTPauth URI for QR code generation.',
              examples: [
                'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(
    z.object({
      last_page: z
        .string()
        .meta({ description: 'Path of the page you used last.' })
        .exactOptional(),
    }),
  )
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
    z.object({
      email: z
        .email()
        .meta({ description: 'Email address of the new user.', examples: ['user@example.com'] }),
      password: z
        .string()
        .meta({ description: 'Password for the new user.', examples: ['password'] }),
      first_name: z
        .string()
        .meta({ description: 'First name of the new user.', examples: ['Jane'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ description: 'Last name of the new user.', examples: ['Doe'] })
        .exactOptional(),
      verification_url: z
        .url()
        .meta({
          description: 'Custom URL for the email verification link.',
          examples: ['https://example.com/verify'],
        })
        .exactOptional(),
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
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
