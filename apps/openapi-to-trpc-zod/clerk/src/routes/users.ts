import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  EmailAddressSchema,
  OAuthAccessTokenSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
  OrganizationMembershipsSchema,
  PasswordHasherSchema,
  PhoneNumberSchema,
  TotalCountSchema,
  TrustedDeviceSchema,
  UserCursorPageSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIdEmailAddress: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        email_address: z
          .string()
          .meta({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
        identification_status: z
          .enum(['verified', 'reserved', 'unverified'])
          .default('verified')
          .meta({
            description:
              'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
          })
          .exactOptional(),
      }),
    )
    .output(EmailAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPhoneNumber: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        phone_number: z
          .string()
          .meta({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
        identification_status: z
          .enum(['verified', 'reserved', 'unverified'])
          .default('verified')
          .meta({
            description:
              'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          })
          .exactOptional(),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      z.object({
        email_address: z.array(z.string()).exactOptional(),
        phone_number: z.array(z.string()).exactOptional(),
        external_id: z.array(z.string()).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        web3_wallet: z.array(z.string()).exactOptional(),
        user_id: z.array(z.string()).exactOptional(),
        organization_id: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        banned: z.boolean().exactOptional(),
        last_active_at_before: z.int().exactOptional(),
        last_active_at_after: z.int().exactOptional(),
        last_active_at_since: z.int().exactOptional(),
        created_at_before: z.int().exactOptional(),
        created_at_after: z.int().exactOptional(),
        last_sign_in_at_before: z.int().exactOptional(),
        last_sign_in_at_after: z.int().exactOptional(),
        provider: z.string().exactOptional(),
        provider_user_id: z.array(z.string()).exactOptional(),
        metadata: z.array(z.string()).max(10).exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        starting_after: z.string().exactOptional(),
        pagination: z.enum(['offset', 'cursor']).exactOptional(),
        ending_before: z.string().exactOptional(),
        remaining_count: z.enum(['100', '1000', '10000', 'exact']).exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
    )
    .output(z.xor([z.array(UserSchema), UserCursorPageSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.strictObject({
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'The first name to assign to the user' })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'The last name to assign to the user' })
          .exactOptional(),
        locale: z
          .string()
          .nullable()
          .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          })
          .exactOptional(),
        email_address: z
          .array(z.string())
          .meta({
            description:
              "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
          })
          .exactOptional(),
        email_address_identification_status: z
          .array(z.enum(['verified', 'reserved']))
          .meta({
            description:
              'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          })
          .exactOptional(),
        phone_number: z
          .array(z.string())
          .meta({
            description:
              "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
          })
          .exactOptional(),
        phone_number_identification_status: z
          .array(z.enum(['verified', 'reserved']))
          .meta({
            description:
              'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          })
          .exactOptional(),
        web3_wallet: z
          .array(z.string())
          .meta({
            description:
              "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
          })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          })
          .exactOptional(),
        password_digest: z
          .string()
          .nullable()
          .meta({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          })
          .exactOptional(),
        password_hasher: PasswordHasherSchema.exactOptional(),
        skip_password_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
          })
          .exactOptional(),
        skip_password_requirement: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
          })
          .exactOptional(),
        skip_restriction_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
          })
          .exactOptional(),
        totp_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          })
          .exactOptional(),
        backup_codes: z
          .array(z.string())
          .meta({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description: 'Metadata saved on the user, that is only visible to your Backend API',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
        delete_self_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If enabled, user can delete themselves via FAPI.\n' })
          .exactOptional(),
        legal_accepted_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        skip_legal_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          })
          .exactOptional(),
        skip_user_requirement: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
          })
          .exactOptional(),
        create_organization_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If enabled, user can create organizations via FAPI.\n' })
          .exactOptional(),
        create_organizations_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.\n',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        bypass_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          })
          .exactOptional(),
        banned: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
          })
          .exactOptional(),
        locked: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCount: t.procedure
    .input(
      z.object({
        email_address: z.array(z.string()).exactOptional(),
        phone_number: z.array(z.string()).exactOptional(),
        external_id: z.array(z.string()).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        web3_wallet: z.array(z.string()).exactOptional(),
        user_id: z.array(z.string()).exactOptional(),
        organization_id: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        banned: z.boolean().exactOptional(),
        last_active_at_before: z.int().exactOptional(),
        last_active_at_after: z.int().exactOptional(),
        last_active_at_since: z.int().exactOptional(),
        created_at_before: z.int().exactOptional(),
        created_at_after: z.int().exactOptional(),
        last_sign_in_at_before: z.int().exactOptional(),
        last_sign_in_at_after: z.int().exactOptional(),
        provider: z.string().exactOptional(),
        provider_user_id: z.array(z.string()).exactOptional(),
      }),
    )
    .output(TotalCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'The first name to assign to the user' })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'The last name to assign to the user' })
          .exactOptional(),
        locale: z
          .string()
          .nullable()
          .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          })
          .exactOptional(),
        primary_email_address_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
          })
          .exactOptional(),
        primary_phone_number_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        primary_web3_wallet_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          })
          .exactOptional(),
        profile_image_id: z
          .string()
          .nullable()
          .meta({ description: "The ID of the image to set as the user's profile image" })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          })
          .exactOptional(),
        password_digest: z
          .string()
          .meta({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          })
          .exactOptional(),
        password_hasher: PasswordHasherSchema.exactOptional(),
        skip_password_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
          })
          .exactOptional(),
        sign_out_of_other_sessions: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
          })
          .exactOptional(),
        reset_device_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
          })
          .exactOptional(),
        reset_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
            deprecated: true,
          })
          .exactOptional(),
        totp_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          })
          .exactOptional(),
        backup_codes: z
          .array(z.string())
          .meta({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        delete_self_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, the user can delete themselves with the Frontend API.' })
          .exactOptional(),
        create_organization_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, the user can create organizations with the Frontend API.',
          })
          .exactOptional(),
        legal_accepted_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        skip_legal_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          })
          .exactOptional(),
        create_organizations_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        bypass_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdBan: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdUnban: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersBan: t.procedure
    .input(
      z.object({
        user_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({ description: 'Array of user IDs to ban' }),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUnban: t.procedure
    .input(
      z.object({
        user_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({ description: 'Array of user IDs to unban' }),
      }),
    )
    .output(z.array(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdLock: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdUnlock: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdMerge: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        from_user_id: z
          .string()
          .meta({
            description:
              'The ID of the user to merge into the user in the path. This user is deleted.',
          }),
        dry_run: z
          .boolean()
          .default(false)
          .meta({ description: 'Return the merged user without changing anything.' })
          .exactOptional(),
      }),
    )
    .output(z.strictObject({ user: UserSchema, deleted_user: UserSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdProfileImage: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProfileImage: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdMetadata: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMetadata: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdBillingSubscription: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(CommerceSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdBillingCredits: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(CommerceCreditBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdBillingCredits: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The credit amount in cents. Must be greater than zero.' }),
        action: z
          .enum(['increase', 'decrease'])
          .meta({ description: 'Whether to increase or decrease the credit balance.' }),
        currency: z
          .string()
          .meta({ description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.' })
          .exactOptional(),
        idempotency_key: z
          .string()
          .meta({
            description:
              'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
          }),
        note: z
          .string()
          .meta({ description: 'An optional note to attach to the ledger entry.' })
          .exactOptional(),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOauthAccessTokensProvider: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        provider: z.string(),
        paginated: z.boolean().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OAuthAccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrganizationMemberships: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrganizationInvitations: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdRemovePassword: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        sign_out_of_other_sessions: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Set to `true` to revoke all of the user's active sessions after removing the password.",
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdVerifyPassword: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        password: z.string().meta({ description: 'The user password to verify' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    )
    .output(z.strictObject({ verified: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdVerifyTotp: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        code: z.string().meta({ description: 'The TOTP or backup code to verify' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        verified: z.boolean().exactOptional(),
        code_type: z.enum(['totp', 'backup_code']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdMfa: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(z.strictObject({ user_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdBackupCode: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(z.strictObject({ user_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPasskeysPasskeyIdentificationId: t.procedure
    .input(z.object({ user_id: z.string(), passkey_identification_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTrustedDevices: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(
      z.object({
        data: z.array(TrustedDeviceSchema),
        total_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Total number of trusted devices' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTrustedDevicesTrustedDeviceId: t.procedure
    .input(z.object({ user_id: z.string(), trusted_device_id: z.string() }))
    .output(TrustedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId: t.procedure
    .input(z.object({ user_id: z.string(), web3_wallet_identification_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTotp: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(z.strictObject({ user_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdExternalAccountsExternalAccountId: t.procedure
    .input(z.object({ user_id: z.string(), external_account_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
