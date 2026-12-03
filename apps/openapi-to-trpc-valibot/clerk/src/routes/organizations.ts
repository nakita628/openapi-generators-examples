import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        include_members_count: v.optional(v.boolean()),
        include_missing_member_with_elevated_permissions: v.optional(v.boolean()),
        query: v.optional(v.string()),
        user_id: v.optional(v.array(v.string())),
        organization_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the User who will become the administrator for the new organization',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, accessible only from the Backend API',
            ),
          ),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
            ),
          ),
        ),
        max_allowed_memberships: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        role_set_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        include_members_count: v.optional(v.boolean()),
        include_missing_member_with_elevated_permissions: v.optional(v.boolean()),
      }),
    )
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new slug of the organization, which needs to be unique in the instance',
            ),
          ),
        ),
        max_allowed_memberships: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
        ),
        admin_delete_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, an admin can delete this organization with the Frontend API.'),
          ),
        ),
        self_serve_sso_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this organization can configure self-serve enterprise SSO.'),
          ),
        ),
        self_serve_directory_sync_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        role_set_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
        ),
        reassignment_mappings: v.optional(
          v.pipe(
            v.nullable(ReassignmentMappingsSchema),
            v.description(
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdLogo: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationWithLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdLogo: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingSubscription: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(CommerceSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(CommerceCreditBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The credit amount in cents. Must be greater than zero.'),
        ),
        action: v.pipe(
          v.picklist(['increase', 'decrease']),
          v.description('Whether to increase or decrease the credit balance.'),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code (e.g. "USD"). Defaults to USD if not provided.'),
          ),
        ),
        idempotency_key: v.pipe(
          v.string(),
          v.description(
            'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
          ),
        ),
        note: v.optional(
          v.pipe(v.string(), v.description('An optional note to attach to the ledger entry.')),
        ),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        email_address: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        email_address: v.pipe(
          v.string(),
          v.description(
            'The email address of the new member that is going to be invited to the organization',
          ),
        ),
        inviter_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            ),
          ),
        ),
        role: v.pipe(v.string(), v.description('The role of the new member in the organization')),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            ),
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsBulk: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        body: v.pipe(
          v.array(
            v.object({
              email_address: v.pipe(
                v.string(),
                v.description(
                  'The email address of the new member that is going to be invited to the organization',
                ),
              ),
              inviter_user_id: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
                  ),
                ),
              ),
              role: v.pipe(
                v.string(),
                v.description('The role of the new member in the organization'),
              ),
              public_metadata: v.optional(
                v.pipe(
                  v.nullable(v.any()),
                  v.description(
                    'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                  ),
                ),
              ),
              private_metadata: v.optional(
                v.pipe(
                  v.nullable(v.any()),
                  v.description(
                    'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                  ),
                ),
              ),
              redirect_url: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
                  ),
                ),
              ),
              expires_in_days: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
                  v.description(
                    'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
                  ),
                ),
              ),
              notify: v.pipe(
                v.optional(v.nullable(v.boolean()), true),
                v.description(
                  'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                ),
              ),
            }),
          ),
          v.minLength(1),
          v.maxLength(10),
        ),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsPending: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(v.object({ organization_id: v.string(), invitation_id: v.string() }))
    .output(OrganizationInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdRevoke: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        invitation_id: v.string(),
        requesting_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        order_by: v.optional(v.string()),
        user_id: v.optional(v.array(v.string())),
        email_address: v.optional(v.array(v.string())),
        phone_number: v.optional(v.array(v.string())),
        username: v.optional(v.array(v.string())),
        web3_wallet: v.optional(v.array(v.string())),
        role: v.optional(v.array(v.string())),
        query: v.optional(v.string()),
        email_address_query: v.optional(v.string()),
        phone_number_query: v.optional(v.string()),
        username_query: v.optional(v.string()),
        name_query: v.optional(v.string()),
        last_active_at_before: v.optional(v.pipe(v.number(), v.integer())),
        last_active_at_after: v.optional(v.pipe(v.number(), v.integer())),
        created_at_before: v.optional(v.pipe(v.number(), v.integer())),
        created_at_after: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          ),
        ),
        role: v.pipe(
          v.string(),
          v.description('The role that the new member will have in the organization.'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        role: v.pipe(v.string(), v.description('The new role of the given membership.')),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserIdMetadata: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDomains: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        verified: v.optional(v.string()),
        enrollment_mode: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomains: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the new domain'))),
        enrollment_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description("The status of domain's verification. Defaults to true"),
          ),
        ),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        domain_id: v.string(),
        enrollment_mode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
        ),
        verified: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description("The status of the domain's verification")),
        ),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership: t.procedure
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
