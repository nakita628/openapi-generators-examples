import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersArgon2: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersBcrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdentities: t.procedure
    .input(
      v.object({
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(IdentityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdentitiesIdentityId: t.procedure
    .input(v.object({ identityId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMd5: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPhpass: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScrypt: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScryptModified: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSha: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserIdEmail: t.procedure
    .input(
      v.object({ userId: v.string(), email: v.pipe(v.string(), v.description('User email.')) }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdJwts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLabels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLogs: t.procedure
    .input(v.object({ userId: v.string(), queries: v.optional(v.array(v.string()), []) }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMemberships: t.procedure
    .input(
      v.object({
        userId: v.string(),
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfa: t.procedure
    .input(
      v.object({
        userId: v.string(),
        mfa: v.pipe(v.boolean(), v.description('Enable or disable MFA.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdMfaAuthenticatorsType: t.procedure
    .input(v.object({ userId: v.string(), type: v.literal('totp') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaFactors: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(MfaFactorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaRecoveryCodes: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdMfaRecoveryCodes: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfaRecoveryCodes: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdName: t.procedure
    .input(
      v.object({
        userId: v.string(),
        name: v.pipe(v.string(), v.description('User name. Max length: 128 chars.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPassword: t.procedure
    .input(
      v.object({
        userId: v.string(),
        password: v.pipe(v.string(), v.description('New user password. Must be at least 8 chars.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPhone: t.procedure
    .input(
      v.object({
        userId: v.string(),
        number: v.pipe(v.string(), v.description('User phone number.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPrefs: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPrefs: t.procedure
    .input(
      v.object({
        userId: v.string(),
        prefs: v.pipe(v.object({}), v.description('Prefs key-value JSON object.')),
      }),
    )
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSessions: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(SessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdSessions: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdSessions: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersUserIdSessionsSessionId: t.procedure
    .input(v.object({ userId: v.string(), sessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargets: t.procedure
    .input(v.object({ userId: v.string(), queries: v.optional(v.array(v.string()), []) }))
    .output(TargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTargets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargetsTargetId: t.procedure
    .input(v.object({ userId: v.string(), targetId: v.string() }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTargetsTargetId: t.procedure
    .input(v.object({ userId: v.string(), targetId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdTargetsTargetId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTokens: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerification: t.procedure
    .input(
      v.object({
        userId: v.string(),
        emailVerification: v.pipe(v.boolean(), v.description('User email verification status.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerificationPhone: t.procedure
    .input(
      v.object({
        userId: v.string(),
        phoneVerification: v.pipe(v.boolean(), v.description('User phone verification status.')),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
