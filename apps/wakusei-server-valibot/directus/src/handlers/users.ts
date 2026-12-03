import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      aggregate: v.optional(
        v.partial(
          v.object({
            count: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            countDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sum: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sumDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avg: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avgDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            min: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            max: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          }),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deep: v.optional(v.object({})),
      alias: v.optional(v.object({})),
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      meta: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['total_count', 'filter_count'])),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(UsersSchema), meta: MetadataSchema })))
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
  .output(v.partial(v.object({ data: UsersSchema })))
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      data: v.optional(UsersSchema),
      keys: v.optional(v.array(v.string())),
    }),
  )
  .output(v.partial(v.object({ data: v.array(UsersSchema) })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UsersSchema })))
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('First name of the user.'),
          v.metadata({ examples: ['Admin'] }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Last name of the user.'),
          v.metadata({ examples: ['User'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Unique email address for the user.'),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
      ),
      password: v.optional(v.pipe(v.string(), v.description('Password of the user.'))),
      location: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The user's location."),
          v.metadata({ examples: [null] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The user's title."),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The user's description."),
          v.metadata({ examples: [null] }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description("The user's tags."),
          v.metadata({ examples: [null] }),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.nullable(v.union([v.string(), FilesSchema])),
          v.description("The user's avatar."),
          v.metadata({ examples: [null] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's language used in Directus."),
          v.metadata({ examples: ['en-US'] }),
        ),
      ),
      theme: v.optional(
        v.pipe(
          v.picklist(['light', 'dark', 'auto']),
          v.description('What theme the user is using.'),
          v.metadata({ examples: ['auto'] }),
        ),
      ),
      tfa_secret: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The 2FA secret string that's used to generate one time passwords."),
          v.metadata({ examples: [null] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'invited', 'draft', 'suspended', 'deleted']),
          v.description('Status of the user.'),
          v.metadata({ examples: ['active'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.union([v.string(), RolesSchema]),
          v.description('Unique identifier of the role of this user.'),
          v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
        ),
      ),
      token: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Static token for the user.')),
      ),
      last_access: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this user used the API last.'),
          v.metadata({ examples: ['2020-05-31T14:32:37Z'] }),
        ),
      ),
      last_page: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Last page that the user was on.'),
          v.metadata({ examples: ['/my-project/settings/collections/a'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.object({}) })))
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
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
    }),
  )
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
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Email address or array of email addresses of the to-be-invited user(s).'),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        token: v.pipe(
          v.string(),
          v.description('Accept invite token.'),
          v.metadata({ examples: ['eyJh...KmUk'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password of the user.'),
          v.metadata({ examples: ['d1r3ctu5'] }),
        ),
      }),
    ),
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UsersSchema })))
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
  .output(v.partial(v.object({ data: UsersSchema })))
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
    v.object({
      secret: v.pipe(
        v.string(),
        v.description('The secret from the tfa/generate endpoint.'),
        v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
      ),
      otp: v.pipe(
        v.string(),
        v.description("One-time-password from the user's authenticator app."),
        v.metadata({ examples: ['123456'] }),
      ),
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
    v.partial(
      v.object({
        password: v.pipe(
          v.string(),
          v.description(
            "The user's current password. Required when using the default authentication provider.",
          ),
          v.metadata({ examples: ['password'] }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            secret: v.pipe(
              v.string(),
              v.description('Base32-encoded TOTP secret to store in the authenticator app.'),
              v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
            ),
            otpauth_url: v.pipe(
              v.string(),
              v.description('OTPauth URI for QR code generation.'),
              v.metadata({
                examples: [
                  'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
    v.partial(
      v.object({ last_page: v.pipe(v.string(), v.description('Path of the page you used last.')) }),
    ),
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
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email address of the new user.'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Password for the new user.'),
        v.metadata({ examples: ['password'] }),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('First name of the new user.'),
          v.metadata({ examples: ['Jane'] }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Last name of the new user.'),
          v.metadata({ examples: ['Doe'] }),
        ),
      ),
      verification_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Custom URL for the email verification link.'),
          v.metadata({ examples: ['https://example.com/verify'] }),
        ),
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
  .input(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
