import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }).exactOptional(),
        phone: z
          .string()
          .meta({
            description:
              "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Plain text user password. Must be at least 8 chars.' })
          .exactOptional(),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersArgon2: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using Argon2.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersBcrypt: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using Bcrypt.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdentities: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(IdentityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdentitiesIdentityId: t.procedure
    .input(z.object({ identityId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMd5: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using MD5.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPhpass: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using PHPass.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScrypt: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using Scrypt.' }),
        passwordSalt: z.string().meta({ description: 'Optional salt used to hash password.' }),
        passwordCpu: z.int().meta({ description: 'Optional CPU cost used to hash password.' }),
        passwordMemory: z
          .int()
          .meta({ description: 'Optional memory cost used to hash password.' }),
        passwordParallel: z
          .int()
          .meta({ description: 'Optional parallelization cost used to hash password.' }),
        passwordLength: z
          .int()
          .meta({ description: 'Optional hash length used to hash password.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScryptModified: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using Scrypt Modified.' }),
        passwordSalt: z.string().meta({ description: 'Salt used to hash password.' }),
        passwordSaltSeparator: z
          .string()
          .meta({ description: 'Salt separator used to hash password.' }),
        passwordSignerKey: z.string().meta({ description: 'Signer key used to hash password.' }),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSha: t.procedure
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        email: z.string().meta({ description: 'User email.' }),
        password: z.string().meta({ description: 'User password hashed using SHA.' }),
        passwordVersion: z
          .enum([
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
          ])
          .meta({
            description:
              "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserIdEmail: t.procedure
    .input(z.object({ userId: z.string(), email: z.string().meta({ description: 'User email.' }) }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdJwts: t.procedure
    .input(
      z.object({
        userId: z.string(),
        sessionId: z
          .string()
          .meta({
            description:
              "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
          })
          .exactOptional(),
        duration: z
          .int()
          .meta({
            description:
              'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
          })
          .exactOptional(),
      }),
    )
    .output(JwtSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLabels: t.procedure
    .input(
      z.object({
        userId: z.string(),
        labels: z
          .array(z.string())
          .meta({
            description:
              'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLogs: t.procedure
    .input(
      z.object({ userId: z.string(), queries: z.array(z.string()).default([]).exactOptional() }),
    )
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMemberships: t.procedure
    .input(
      z.object({
        userId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfa: t.procedure
    .input(
      z.object({
        userId: z.string(),
        mfa: z.boolean().meta({ description: 'Enable or disable MFA.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdMfaAuthenticatorsType: t.procedure
    .input(z.object({ userId: z.string(), type: z.literal('totp') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaFactors: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(MfaFactorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaRecoveryCodes: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(MfaRecoveryCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdMfaRecoveryCodes: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfaRecoveryCodes: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdName: t.procedure
    .input(
      z.object({
        userId: z.string(),
        name: z.string().meta({ description: 'User name. Max length: 128 chars.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPassword: t.procedure
    .input(
      z.object({
        userId: z.string(),
        password: z.string().meta({ description: 'New user password. Must be at least 8 chars.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPhone: t.procedure
    .input(
      z.object({
        userId: z.string(),
        number: z.string().meta({ description: 'User phone number.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPrefs: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPrefs: t.procedure
    .input(
      z.object({
        userId: z.string(),
        prefs: z.object({}).meta({ description: 'Prefs key-value JSON object.' }),
      }),
    )
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSessions: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(SessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdSessions: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdSessions: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersUserIdSessionsSessionId: t.procedure
    .input(z.object({ userId: z.string(), sessionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdStatus: t.procedure
    .input(
      z.object({
        userId: z.string(),
        status: z
          .boolean()
          .meta({
            description:
              'User Status. To activate the user pass `true` and to block the user pass `false`.',
          }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargets: t.procedure
    .input(
      z.object({ userId: z.string(), queries: z.array(z.string()).default([]).exactOptional() }),
    )
    .output(TargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTargets: t.procedure
    .input(
      z.object({
        userId: z.string(),
        targetId: z
          .string()
          .meta({
            description:
              "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        providerType: z
          .enum(['email', 'sms', 'push'])
          .meta({
            description:
              'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
          }),
        identifier: z
          .string()
          .meta({ description: 'The target identifier (token, email, phone etc.)' }),
        providerId: z
          .string()
          .meta({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          })
          .exactOptional(),
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargetsTargetId: t.procedure
    .input(z.object({ userId: z.string(), targetId: z.string() }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTargetsTargetId: t.procedure
    .input(z.object({ userId: z.string(), targetId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdTargetsTargetId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        targetId: z.string(),
        identifier: z
          .string()
          .meta({ description: 'The target identifier (token, email, phone etc.)' })
          .exactOptional(),
        providerId: z
          .string()
          .meta({
            description:
              'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
          })
          .exactOptional(),
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTokens: t.procedure
    .input(
      z.object({
        userId: z.string(),
        length: z
          .int()
          .meta({ description: 'Token length in characters. The default length is 6 characters' })
          .exactOptional(),
        expire: z
          .int()
          .meta({
            description:
              'Token expiration period in seconds. The default expiration is 15 minutes.',
          })
          .exactOptional(),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerification: t.procedure
    .input(
      z.object({
        userId: z.string(),
        emailVerification: z.boolean().meta({ description: 'User email verification status.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerificationPhone: t.procedure
    .input(
      z.object({
        userId: z.string(),
        phoneVerification: z.boolean().meta({ description: 'User phone verification status.' }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
