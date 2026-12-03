import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include_members_count: z.boolean().exactOptional(),
        include_missing_member_with_elevated_permissions: z.boolean().exactOptional(),
        query: z.string().exactOptional(),
        user_id: z.array(z.string()).exactOptional(),
        organization_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({
            description:
              'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          }),
        created_by: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the User who will become the administrator for the new organization',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description: 'Metadata saved on the organization, accessible only from the Backend API',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
          })
          .exactOptional(),
        slug: z
          .string()
          .nullable()
          .meta({
            description:
              'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
          })
          .exactOptional(),
        max_allowed_memberships: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'The maximum number of memberships allowed for this organization' })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        role_set_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        include_members_count: z.boolean().exactOptional(),
        include_missing_member_with_elevated_permissions: z.boolean().exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
          })
          .exactOptional(),
        slug: z
          .string()
          .nullable()
          .meta({
            description:
              'The new slug of the organization, which needs to be unique in the instance',
          })
          .exactOptional(),
        max_allowed_memberships: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'The maximum number of memberships allowed for this organization' })
          .exactOptional(),
        admin_delete_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, an admin can delete this organization with the Frontend API.',
          })
          .exactOptional(),
        self_serve_sso_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether this organization can configure self-serve enterprise SSO.',
          })
          .exactOptional(),
        self_serve_directory_sync_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        role_set_key: z
          .string()
          .nullable()
          .meta({
            description:
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
          })
          .exactOptional(),
        reassignment_mappings: ReassignmentMappingsSchema.nullable()
          .meta({
            description:
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMetadata: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdLogo: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationWithLogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdLogo: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingSubscription: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(CommerceSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(CommerceCreditBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdBillingCredits: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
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
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
        email_address: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        email_address: z
          .string()
          .meta({
            description:
              'The email address of the new member that is going to be invited to the organization',
          }),
        inviter_user_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
          })
          .exactOptional(),
        role: z.string().meta({ description: 'The role of the new member in the organization' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
          })
          .exactOptional(),
        redirect_url: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
          })
          .exactOptional(),
        expires_in_days: z
          .int()
          .min(1)
          .max(365)
          .nullable()
          .meta({
            description:
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
          })
          .exactOptional(),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsBulk: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        body: z
          .array(
            z.object({
              email_address: z
                .string()
                .meta({
                  description:
                    'The email address of the new member that is going to be invited to the organization',
                }),
              inviter_user_id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({ description: 'The role of the new member in the organization' }),
              public_metadata: z
                .any()
                .nullable()
                .meta({
                  description:
                    'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                })
                .exactOptional(),
              private_metadata: z
                .any()
                .nullable()
                .meta({
                  description:
                    'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
                })
                .exactOptional(),
              redirect_url: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
                })
                .exactOptional(),
              expires_in_days: z
                .int()
                .min(1)
                .max(365)
                .nullable()
                .meta({
                  description:
                    'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
                })
                .exactOptional(),
              notify: z
                .boolean()
                .nullable()
                .default(true)
                .meta({
                  description:
                    'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .max(10),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsPending: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationInvitationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(z.object({ organization_id: z.string(), invitation_id: z.string() }))
    .output(OrganizationInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdRevoke: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        invitation_id: z.string(),
        requesting_user_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        order_by: z.string().exactOptional(),
        user_id: z.array(z.string()).exactOptional(),
        email_address: z.array(z.string()).exactOptional(),
        phone_number: z.array(z.string()).exactOptional(),
        username: z.array(z.string()).exactOptional(),
        web3_wallet: z.array(z.string()).exactOptional(),
        role: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        last_active_at_before: z.int().exactOptional(),
        last_active_at_after: z.int().exactOptional(),
        created_at_before: z.int().exactOptional(),
        created_at_after: z.int().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdMemberships: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_id: z
          .string()
          .meta({
            description:
              'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          }),
        role: z
          .string()
          .meta({ description: 'The role that the new member will have in the organization.' }),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the organization membership that is only visible to your backend.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(z.object({ organization_id: z.string(), user_id: z.string() }))
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_id: z.string(),
        role: z.string().meta({ description: 'The new role of the given membership.' }),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdMembershipsUserIdMetadata: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_id: z.string(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdDomains: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        verified: z.string().exactOptional(),
        enrollment_mode: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomains: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        name: z.string().meta({ description: 'The name of the new domain' }).exactOptional(),
        enrollment_mode: z
          .string()
          .meta({
            description:
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: "The status of domain's verification. Defaults to true" })
          .exactOptional(),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDomainsDomainId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        domain_id: z.string(),
        enrollment_mode: z
          .string()
          .nullable()
          .meta({
            description:
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
          })
          .exactOptional(),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: "The status of the domain's verification" })
          .exactOptional(),
      }),
    )
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership: t.procedure
    .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
    .output(OrganizationDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
