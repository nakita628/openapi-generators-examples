import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  OrganizationDomainSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationsSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipsSchema,
  OrganizationSchema,
  OrganizationWithLogoSchema,
  OrganizationsSchema,
  ReassignmentMappingsSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_members_count: Schema.optionalKey(Schema.Boolean),
          include_missing_member_with_elevated_permissions: Schema.optionalKey(Schema.Boolean),
          query: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          organization_id: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the User who will become the administrator for the new organization',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization, accessible only from the Backend API',
            }),
          ),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
            }),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
            }),
          ),
          max_allowed_memberships: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'The maximum number of memberships allowed for this organization',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            }),
          ),
          role_set_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          include_members_count: Schema.optionalKey(Schema.Boolean),
          include_missing_member_with_elevated_permissions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
              jsonSchemaDeprecated: true,
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
              jsonSchemaDeprecated: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
            }),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The new slug of the organization, which needs to be unique in the instance',
            }),
          ),
          max_allowed_memberships: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'The maximum number of memberships allowed for this organization',
            }),
          ),
          admin_delete_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, an admin can delete this organization with the Frontend API.',
            }),
          ),
          self_serve_sso_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether this organization can configure self-serve enterprise SSO.',
            }),
          ),
          self_serve_directory_sync_enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether this organization can configure self-serve Directory Sync (SCIM).',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            }),
          ),
          role_set_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            }),
          ),
          reassignment_mappings: Schema.optionalKey(
            Schema.NullOr(ReassignmentMappingsSchema).annotate({
              description:
                "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          public_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          public_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationWithLogoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommerceSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organization_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommerceCreditBalanceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          amount: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The credit amount in cents. Must be greater than zero.' }),
          action: Schema.Literals(['increase', 'decrease']).annotate({
            description: 'Whether to increase or decrease the credit balance.',
          }),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency code (e.g. "USD"). Defaults to USD if not provided.',
            }),
          ),
          idempotency_key: Schema.String.annotate({
            description:
              'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional note to attach to the ledger entry.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommerceCreditLedgerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
          email_address: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          email_address: Schema.String.annotate({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
          inviter_user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            }),
          ),
          role: Schema.String.annotate({
            description: 'The role of the new member in the organization',
          }),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            }),
          ),
          redirect_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            }),
          ),
          expires_in_days: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(365),
              ),
            ).annotate({
              description:
                'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            }),
          ),
          notify: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              email_address: Schema.String.annotate({
                description:
                  'The email address of the new member that is going to be invited to the organization',
              }),
              inviter_user_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
                }),
              ),
              role: Schema.String.annotate({
                description: 'The role of the new member in the organization',
              }),
              public_metadata: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                }),
              ),
              private_metadata: Schema.optionalKey(
                Schema.NullOr(Schema.Unknown).annotate({
                  description:
                    'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                }),
              ),
              redirect_url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
                }),
              ),
              expires_in_days: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(365),
                  ),
                ).annotate({
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
                }),
              ),
              notify: Schema.NullOr(Schema.Boolean)
                .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
                .annotate({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                }),
            }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsPending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, invitation_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          invitation_id: Schema.String,
          requesting_user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          order_by: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          email_address: Schema.optionalKey(Schema.Array(Schema.String)),
          phone_number: Schema.optionalKey(Schema.Array(Schema.String)),
          username: Schema.optionalKey(Schema.Array(Schema.String)),
          web3_wallet: Schema.optionalKey(Schema.Array(Schema.String)),
          role: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(Schema.String),
          email_address_query: Schema.optionalKey(Schema.String),
          phone_number_query: Schema.optionalKey(Schema.String),
          username_query: Schema.optionalKey(Schema.String),
          name_query: Schema.optionalKey(Schema.String),
          last_active_at_before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          last_active_at_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          created_at_before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          created_at_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String.annotate({
            description:
              'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          }),
          role: Schema.String.annotate({
            description: 'The role that the new member will have in the organization.',
          }),
          public_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Metadata saved on the organization membership that is only visible to your backend.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          role: Schema.String.annotate({ description: 'The new role of the given membership.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          user_id: Schema.String,
          public_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            }),
          ),
          private_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          verified: Schema.optionalKey(Schema.String),
          enrollment_mode: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the new domain' }),
          ),
          enrollment_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            }),
          ),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "The status of domain's verification. Defaults to true",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.String,
          domain_id: Schema.String,
          enrollment_mode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            }),
          ),
          verified: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "The status of the domain's verification",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id: Schema.String, domain_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
