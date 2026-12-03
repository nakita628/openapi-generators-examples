import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IdentityListSchema,
  JwtSchema,
  LogListSchema,
  MembershipListSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  PreferencesSchema,
  SessionListSchema,
  SessionSchema,
  TargetListSchema,
  TargetSchema,
  TokenSchema,
  UserListSchema,
  UserSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'List users',
    description:
      "Get a list of all the project's users. You can use the query params to filter your results.",
    successDescription: 'Users List',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(UserListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create user',
    description: 'Create a new user.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.description('User email.'))),
      phone: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          ),
        ),
      ),
      password: v.optional(
        v.pipe(v.string(), v.description('Plain text user password. Must be at least 8 chars.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersArgon2 = os
  .route({
    method: 'POST',
    path: '/users/argon2',
    tags: ['users'],
    summary: 'Create user with Argon2 password',
    description:
      'Create a new user. Password provided must be hashed with the [Argon2](https://en.wikipedia.org/wiki/Argon2) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using Argon2.')),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersBcrypt = os
  .route({
    method: 'POST',
    path: '/users/bcrypt',
    tags: ['users'],
    summary: 'Create user with bcrypt password',
    description:
      'Create a new user. Password provided must be hashed with the [Bcrypt](https://en.wikipedia.org/wiki/Bcrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using Bcrypt.')),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdentities = os
  .route({
    method: 'GET',
    path: '/users/identities',
    tags: ['users'],
    summary: 'List identities',
    description: 'Get identities for all users.',
    successDescription: 'Identities List',
  })
  .input(
    v.object({
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(IdentityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdentitiesIdentityId = os
  .route({
    method: 'DELETE',
    path: '/users/identities/{identityId}',
    tags: ['users'],
    summary: 'Delete identity',
    description: 'Delete an identity by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ identityId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersMd5 = os
  .route({
    method: 'POST',
    path: '/users/md5',
    tags: ['users'],
    summary: 'Create user with MD5 password',
    description:
      'Create a new user. Password provided must be hashed with the [MD5](https://en.wikipedia.org/wiki/MD5) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using MD5.')),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersPhpass = os
  .route({
    method: 'POST',
    path: '/users/phpass',
    tags: ['users'],
    summary: 'Create user with PHPass password',
    description:
      'Create a new user. Password provided must be hashed with the [PHPass](https://www.openwall.com/phpass/) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using PHPass.')),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersScrypt = os
  .route({
    method: 'POST',
    path: '/users/scrypt',
    tags: ['users'],
    summary: 'Create user with Scrypt password',
    description:
      'Create a new user. Password provided must be hashed with the [Scrypt](https://github.com/Tarsnap/scrypt) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using Scrypt.')),
      passwordSalt: v.pipe(v.string(), v.description('Optional salt used to hash password.')),
      passwordCpu: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Optional CPU cost used to hash password.'),
      ),
      passwordMemory: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Optional memory cost used to hash password.'),
      ),
      passwordParallel: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Optional parallelization cost used to hash password.'),
      ),
      passwordLength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Optional hash length used to hash password.'),
      ),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersScryptModified = os
  .route({
    method: 'POST',
    path: '/users/scrypt-modified',
    tags: ['users'],
    summary: 'Create user with Scrypt modified password',
    description:
      'Create a new user. Password provided must be hashed with the [Scrypt Modified](https://gist.github.com/Meldiron/eecf84a0225eccb5a378d45bb27462cc) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using Scrypt Modified.')),
      passwordSalt: v.pipe(v.string(), v.description('Salt used to hash password.')),
      passwordSaltSeparator: v.pipe(
        v.string(),
        v.description('Salt separator used to hash password.'),
      ),
      passwordSignerKey: v.pipe(v.string(), v.description('Signer key used to hash password.')),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSha = os
  .route({
    method: 'POST',
    path: '/users/sha',
    tags: ['users'],
    summary: 'Create user with SHA password',
    description:
      'Create a new user. Password provided must be hashed with the [SHA](https://en.wikipedia.org/wiki/Secure_Hash_Algorithm) algorithm. Use the [POST /users](https://appwrite.io/docs/server/users#usersCreate) endpoint to create users with a plain text password.',
    successStatus: 201,
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.description(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      email: v.pipe(v.string(), v.description('User email.')),
      password: v.pipe(v.string(), v.description('User password hashed using SHA.')),
      passwordVersion: v.optional(
        v.pipe(
          v.picklist([
            'sha1',
            'sha224',
            'sha256',
            'sha384',
            'sha512/224',
            'sha512/256',
            'sha512',
            'sha3-224',
            'sha3-256',
            'sha3-384',
            'sha3-512',
          ]),
          v.description(
            "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('User name. Max length: 128 chars.'))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['users'],
    summary: 'Get user',
    description: 'Get a user by its unique ID.',
    successDescription: 'User',
  })
  .input(v.object({ userId: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['users'],
    summary: 'Delete user',
    description:
      "Delete a user by its unique ID, thereby releasing it's ID. Since ID is released and can be reused, all user-related resources like documents or storage files should be deleted before user deletion. If you want to keep ID reserved, use the [updateStatus](https://appwrite.io/docs/server/users#usersUpdateStatus) endpoint instead.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdEmail = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/email',
    tags: ['users'],
    summary: 'Update email',
    description: 'Update the user email by its unique ID.',
    successDescription: 'User',
  })
  .input(v.object({ userId: v.string(), email: v.pipe(v.string(), v.description('User email.')) }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdJwts = os
  .route({
    method: 'POST',
    path: '/users/{userId}/jwts',
    tags: ['users'],
    summary: 'Create user JWT',
    description:
      'Use this endpoint to create a JSON Web Token for user by its unique ID. You can use the resulting JWT to authenticate on behalf of the user. The JWT secret will become invalid if the session it uses gets deleted.',
    successStatus: 201,
    successDescription: 'JWT',
  })
  .input(
    v.object({
      userId: v.string(),
      sessionId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
          ),
        ),
      ),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
          ),
        ),
      ),
    }),
  )
  .output(JwtSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdLabels = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/labels',
    tags: ['users'],
    summary: 'Update user labels',
    description:
      "Update the user labels by its unique ID. \n\nLabels can be used to grant access to resources. While teams are a way for user's to share access to a resource, labels can be defined by the developer to grant access without an invitation. See the [Permissions docs](https://appwrite.io/docs/permissions) for more info.",
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      labels: v.pipe(
        v.array(v.string()),
        v.description(
          'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdLogs = os
  .route({
    method: 'GET',
    path: '/users/{userId}/logs',
    tags: ['users'],
    summary: 'List user logs',
    description: 'Get the user activity logs list by its unique ID.',
    successDescription: 'Logs List',
  })
  .input(
    v.object({
      userId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(LogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMemberships = os
  .route({
    method: 'GET',
    path: '/users/{userId}/memberships',
    tags: ['users'],
    summary: 'List user memberships',
    description: 'Get the user membership list by its unique ID.',
    successDescription: 'Memberships List',
  })
  .input(
    v.object({
      userId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      search: v.optional(v.optional(v.string(), '')),
    }),
  )
  .output(MembershipListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdMfa = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/mfa',
    tags: ['users'],
    summary: 'Update MFA',
    description: 'Enable or disable MFA on a user account.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdMfaAuthenticatorsType = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/mfa/authenticators/{type}',
    tags: ['users'],
    summary: 'Delete authenticator',
    description: 'Delete an authenticator app.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ userId: v.string(), type: v.literal('totp') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMfaFactors = os
  .route({
    method: 'GET',
    path: '/users/{userId}/mfa/factors',
    tags: ['users'],
    summary: 'List factors',
    description: 'List the factors available on the account to be used as a MFA challange.',
    successDescription: 'MFAFactors',
  })
  .input(v.object({ userId: v.string() }))
  .output(MfaFactorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdMfaRecoveryCodes = os
  .route({
    method: 'GET',
    path: '/users/{userId}/mfa/recovery-codes',
    tags: ['users'],
    summary: 'Get MFA recovery codes',
    description:
      'Get recovery codes that can be used as backup for MFA flow by User ID. Before getting codes, they must be generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
    successDescription: 'MFA Recovery Codes',
  })
  .input(v.object({ userId: v.string() }))
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdMfaRecoveryCodes = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/mfa/recovery-codes',
    tags: ['users'],
    summary: 'Update MFA recovery codes (regenerate)',
    description:
      'Regenerate recovery codes that can be used as backup for MFA flow by User ID. Before regenerating codes, they must be first generated using [createMfaRecoveryCodes](/docs/references/cloud/client-web/account#createMfaRecoveryCodes) method.',
    successDescription: 'MFA Recovery Codes',
  })
  .input(v.object({ userId: v.string() }))
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdMfaRecoveryCodes = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/mfa/recovery-codes',
    tags: ['users'],
    summary: 'Create MFA recovery codes',
    description:
      'Generate recovery codes used as backup for MFA flow for User ID. Recovery codes can be used as a MFA verification type in [createMfaChallenge](/docs/references/cloud/client-web/account#createMfaChallenge) method by client SDK.',
    successStatus: 201,
    successDescription: 'MFA Recovery Codes',
  })
  .input(v.object({ userId: v.string() }))
  .output(MfaRecoveryCodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdName = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/name',
    tags: ['users'],
    summary: 'Update name',
    description: 'Update the user name by its unique ID.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdPassword = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/password',
    tags: ['users'],
    summary: 'Update password',
    description: 'Update the user password by its unique ID.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdPhone = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/phone',
    tags: ['users'],
    summary: 'Update phone',
    description: 'Update the user phone by its unique ID.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      number: v.pipe(v.string(), v.description('User phone number.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPrefs = os
  .route({
    method: 'GET',
    path: '/users/{userId}/prefs',
    tags: ['users'],
    summary: 'Get user preferences',
    description: 'Get the user preferences by its unique ID.',
    successDescription: 'Preferences',
  })
  .input(v.object({ userId: v.string() }))
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdPrefs = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/prefs',
    tags: ['users'],
    summary: 'Update user preferences',
    description:
      'Update the user preferences by its unique ID. The object you pass is stored as is, and replaces any previous value. The maximum allowed prefs size is 64kB and throws error if exceeded.',
    successDescription: 'Preferences',
  })
  .input(
    v.object({
      userId: v.string(),
      prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')),
    }),
  )
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdSessions = os
  .route({
    method: 'GET',
    path: '/users/{userId}/sessions',
    tags: ['users'],
    summary: 'List user sessions',
    description: 'Get the user sessions list by its unique ID.',
    successDescription: 'Sessions List',
  })
  .input(v.object({ userId: v.string() }))
  .output(SessionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdSessions = os
  .route({
    method: 'POST',
    path: '/users/{userId}/sessions',
    tags: ['users'],
    summary: 'Create session',
    description:
      'Creates a session for a user. Returns an immediately usable session object.\n\nIf you want to generate a token for a custom authentication flow, use the [POST /users/{userId}/tokens](https://appwrite.io/docs/server/users#createToken) endpoint.',
    successStatus: 201,
    successDescription: 'Session',
  })
  .input(v.object({ userId: v.string() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdSessions = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/sessions',
    tags: ['users'],
    summary: 'Delete user sessions',
    description: "Delete all user's sessions by using the user's unique ID.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/sessions/{sessionId}',
    tags: ['users'],
    summary: 'Delete user session',
    description: 'Delete a user sessions by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ userId: v.string(), sessionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdStatus = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/status',
    tags: ['users'],
    summary: 'Update user status',
    description:
      "Update the user status by its unique ID. Use this endpoint as an alternative to deleting a user if you want to keep user's ID reserved.",
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      status: v.pipe(
        v.boolean(),
        v.description(
          'User Status. To activate the user pass `true` and to block the user pass `false`.',
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdTargets = os
  .route({
    method: 'GET',
    path: '/users/{userId}/targets',
    tags: ['users'],
    summary: 'List user targets',
    description: 'List the messaging targets that are associated with a user.',
    successDescription: 'Target list',
  })
  .input(
    v.object({
      userId: v.string(),
      queries: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
    }),
  )
  .output(TargetListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdTargets = os
  .route({
    method: 'POST',
    path: '/users/{userId}/targets',
    tags: ['users'],
    summary: 'Create user target',
    description: 'Create a messaging target.',
    successStatus: 201,
    successDescription: 'Target',
  })
  .input(
    v.object({
      userId: v.string(),
      targetId: v.pipe(
        v.string(),
        v.description(
          "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
      ),
      providerType: v.pipe(
        v.picklist(['email', 'sms', 'push']),
        v.description(
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
        ),
      ),
      identifier: v.pipe(
        v.string(),
        v.description('The target identifier (token, email, phone etc.)'),
      ),
      providerId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          ),
        ),
      ),
    }),
  )
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdTargetsTargetId = os
  .route({
    method: 'GET',
    path: '/users/{userId}/targets/{targetId}',
    tags: ['users'],
    summary: 'Get user target',
    description: "Get a user's push notification target by ID.",
    successDescription: 'Target',
  })
  .input(v.object({ userId: v.string(), targetId: v.string() }))
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserIdTargetsTargetId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}/targets/{targetId}',
    tags: ['users'],
    summary: 'Delete user target',
    description: 'Delete a messaging target.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ userId: v.string(), targetId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdTargetsTargetId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/targets/{targetId}',
    tags: ['users'],
    summary: 'Update user target',
    description: 'Update a messaging target.',
    successDescription: 'Target',
  })
  .input(
    v.object({
      userId: v.string(),
      targetId: v.string(),
      identifier: v.optional(
        v.pipe(v.string(), v.description('The target identifier (token, email, phone etc.)')),
      ),
      providerId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          ),
        ),
      ),
    }),
  )
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdTokens = os
  .route({
    method: 'POST',
    path: '/users/{userId}/tokens',
    tags: ['users'],
    summary: 'Create token',
    description:
      'Returns a token with a secret key for creating a session. Use the user ID and secret and submit a request to the [PUT /account/sessions/token](https://appwrite.io/docs/references/cloud/client-web/account#createSession) endpoint to complete the login process.\n',
    successStatus: 201,
    successDescription: 'Token',
  })
  .input(
    v.object({
      userId: v.string(),
      length: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Token length in characters. The default length is 6 characters'),
        ),
      ),
      expire: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Token expiration period in seconds. The default expiration is 15 minutes.',
          ),
        ),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdVerification = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/verification',
    tags: ['users'],
    summary: 'Update email verification',
    description: 'Update the user email verification status by its unique ID.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserIdVerificationPhone = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}/verification/phone',
    tags: ['users'],
    summary: 'Update phone verification',
    description: 'Update the user phone verification status by its unique ID.',
    successDescription: 'User',
  })
  .input(
    v.object({
      userId: v.string(),
      phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
