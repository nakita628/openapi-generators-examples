import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getOrganizations = os
  .route({
    method: 'GET',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'Get a list of organizations for an instance',
    description:
      'This request returns the list of organizations for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organizations are ordered by descending creation date.\nMost recent organizations will be returned first.',
    successDescription: 'A list of organizations',
  })
  .input(
    type({
      'include_members_count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_missing_member_with_elevated_permissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'query?': type('string'),
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'organization_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_by?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizations = os
  .route({
    method: 'POST',
    path: '/organizations',
    tags: ['Organizations'],
    summary: 'Create an organization',
    description:
      'Creates a new organization with the given name for an instance.\nYou can specify an optional slug for the new organization.\nIf provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-".\nOrganization slugs must be unique for the instance.\nYou can provide additional metadata for the organization and set any custom attribute you want.\nOrganizations support private and public metadata.\nPrivate metadata can only be accessed from the Backend API.\nPublic metadata can be accessed from the Backend API, and are read-only from the Frontend API.\nThe `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don\'t explicitly set a different organization as active before then.',
    successDescription: 'An organization',
  })
  .input(
    type({
      name: type('string').describe(
        'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
      ),
      'created_by?': type('string | null').describe(
        'The ID of the User who will become the administrator for the new organization',
      ),
      'private_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization, accessible only from the Backend API',
      ),
      'public_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
      ),
      'slug?': type('string | null').describe(
        'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
      ),
      'max_allowed_memberships?': type('number.integer >= 0 | null').describe(
        'The maximum number of memberships allowed for this organization',
      ),
      'created_at?': type('string | null').describe(
        'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      ),
      'role_set_key?': type('string | null').describe(
        'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Retrieve an organization by ID or slug',
    description:
      'Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.',
    successDescription: 'An organization',
  })
  .input(
    type({
      organization_id: type('string'),
      'include_members_count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_missing_member_with_elevated_permissions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Delete an organization',
    description:
      "Deletes the given organization.\nPlease note that deleting an organization will also delete all memberships and invitations.\nThis is not reversible.\n\nAfter the organization is deleted, any user's active sessions that contain the deleted\norganization will be cleared.",
    successDescription: 'Deleted Object',
  })
  .input(type({ organization_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organization_id}',
    tags: ['Organizations'],
    summary: 'Update an organization',
    description: 'Updates an existing organization',
    successDescription: 'An organization',
  })
  .input(
    type({
      organization_id: type('string'),
      'public_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
      ),
      'private_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
      ),
      'name?': type('string | null').describe(
        'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
      ),
      'slug?': type('string | null').describe(
        'The new slug of the organization, which needs to be unique in the instance',
      ),
      'max_allowed_memberships?': type('number.integer >= 0 | null').describe(
        'The maximum number of memberships allowed for this organization',
      ),
      'admin_delete_enabled?': type('boolean | null').describe(
        'If true, an admin can delete this organization with the Frontend API.',
      ),
      'self_serve_sso_enabled?': type('boolean | null').describe(
        'Whether this organization can configure self-serve enterprise SSO.',
      ),
      'self_serve_directory_sync_enabled?': type('boolean | null').describe(
        'Whether this organization can configure self-serve Directory Sync (SCIM).',
      ),
      'created_at?': type('string | null').describe(
        'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
      ),
      'role_set_key?': type('string | null').describe(
        'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
      ),
      'reassignment_mappings?': type(ReassignmentMappingsSchema)
        .or('null')
        .describe(
          "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
        ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdMetadata = os
  .route({
    method: 'PUT',
    path: '/organizations/{organization_id}/metadata',
    tags: ['Organizations'],
    summary: 'Replace metadata for an organization',
    description:
      "Replace an organization's metadata attributes with the provided values.\nUnlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this\nendpoint replaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are left unchanged.\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly\nintend to overwrite a metadata field wholesale.",
    successDescription: 'An organization',
  })
  .input(
    type({
      organization_id: type('string'),
      'public_metadata?': type('unknown').describe(
        'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
      ),
      'private_metadata?': type('unknown').describe(
        'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organization_id}/metadata',
    tags: ['Organizations'],
    summary: 'Merge and update metadata for an organization',
    description:
      'Update organization metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge.\nDeep meaning that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.',
    successDescription: 'An organization',
  })
  .input(
    type({
      organization_id: type('string'),
      'public_metadata?': type('unknown').describe(
        'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
      ),
      'private_metadata?': type('unknown').describe(
        'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationIdLogo = os
  .route({
    method: 'PUT',
    path: '/organizations/{organization_id}/logo',
    tags: ['Organizations'],
    summary: 'Upload a logo for the organization',
    description:
      "Set or replace an organization's logo, by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.",
    successDescription: 'An organization with a logo URL.',
  })
  .input(type({ organization_id: type('string') }))
  .output(OrganizationWithLogoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdLogo = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organization_id}/logo',
    tags: ['Organizations'],
    summary: "Delete the organization's logo.",
    description: "Delete the organization's logo.",
    successDescription: 'An organization',
  })
  .input(type({ organization_id: type('string') }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdBillingSubscription = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/billing/subscription',
    tags: ['Organizations', 'Billing'],
    summary: "Retrieve an organization's billing subscription",
    description:
      'Retrieves the billing subscription for the specified organization.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the organization is subscribed to.',
    successDescription: 'A commerce subscription.',
  })
  .input(type({ organization_id: type('string') }))
  .output(CommerceSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdBillingCredits = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/billing/credits',
    tags: ['Organizations', 'Billing'],
    summary: "Retrieve an organization's credit balance",
    description:
      'Retrieves the current credit balance for the specified organization.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.',
    successDescription: "A payer's credit balance.",
  })
  .input(type({ organization_id: type('string') }))
  .output(CommerceCreditBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdBillingCredits = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/billing/credits',
    tags: ['Organizations', 'Billing'],
    summary: "Adjust an organization's credit balance",
    description:
      'Increases or decreases the credit balance for the specified organization.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
    successDescription: 'A credit ledger entry.',
  })
  .input(
    type({
      organization_id: type('string'),
      amount: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The credit amount in cents. Must be greater than zero.'),
      action: type("'increase' | 'decrease'").describe(
        'Whether to increase or decrease the credit balance.',
      ),
      'currency?': type('string').describe(
        'The currency code (e.g. "USD"). Defaults to USD if not provided.',
      ),
      idempotency_key: type('string').describe(
        'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
      ),
      'note?': type('string').describe('An optional note to attach to the ledger entry.'),
    }),
  )
  .output(CommerceCreditLedgerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/invitations',
    tags: ['Organization Invitations'],
    summary: 'Get a list of organization invitations',
    description:
      "This request returns the list of organization invitations.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.",
    successDescription: 'A list of organization invitations',
  })
  .input(
    type({
      organization_id: type('string'),
      'status?': type("'pending' | 'accepted' | 'revoked' | 'expired'"),
      'email_address?': type('string'),
      'order_by?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationInvitationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInvitations = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/invitations',
    tags: ['Organization Invitations'],
    summary: 'Create and send an organization invitation',
    description:
      'Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization.\nYou can specify the `role` for the invited organization member.\n\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\n\nThe request body supports passing an optional `redirect_url` parameter.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the URL provided.\nUse this parameter to implement a custom invitation acceptance flow.\n\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter.\nThat user must be a member with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\n\nYou can optionally provide public and private metadata for the organization invitation.\nThe public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
    successDescription: 'An organization invitation',
  })
  .input(
    type({
      organization_id: type('string'),
      email_address: type('string').describe(
        'The email address of the new member that is going to be invited to the organization',
      ),
      'inviter_user_id?': type('string | null').describe(
        'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
      ),
      role: type('string').describe('The role of the new member in the organization'),
      'public_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      ),
      'private_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      ),
      'redirect_url?': type('string | null').describe(
        'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
      ),
      'expires_in_days?': type('number.integer >= 1 & number.integer <= 365 | null').describe(
        'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
      ),
      'notify?': type('boolean | null').describe(
        'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
      ),
    }),
  )
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInvitationsBulk = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/invitations/bulk',
    tags: ['Organization Invitations'],
    summary: 'Bulk create and send organization invitations',
    description:
      'Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.\n\nYou can specify a different `role` for each invited organization member.\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\nThe request body supports passing an optional `redirect_url` parameter for each invitation.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the provided URL.\nUse this parameter to implement a custom invitation acceptance flow.\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation\ncan have a different inviter user.\nInviter users must be members with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\nYou can optionally provide public and private metadata for each organization invitation. The public metadata are visible\nby both the Frontend and the Backend, whereas the private metadata are only visible by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
    successDescription: 'A list of organization invitations',
  })
  .input(type({ organization_id: type('string') }))
  .output(OrganizationInvitationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitationsPending = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/invitations/pending',
    tags: ['Organization Invitations'],
    summary: 'Get a list of pending organization invitations',
    description:
      'This request returns the list of organization invitations with "pending" status.\nThese are the organization invitations that can still be used to join the organization, but have not been accepted by the invited user yet.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.',
    deprecated: true,
    successDescription: 'A list of organization invitations',
  })
  .input(
    type({
      organization_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationInvitationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdInvitationsInvitationId = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/invitations/{invitation_id}',
    tags: ['Organization Invitations'],
    summary: 'Retrieve an organization invitation by ID',
    description: 'Use this request to get an existing organization invitation by ID.',
    successDescription: 'An organization invitation',
  })
  .input(type({ organization_id: type('string'), invitation_id: type('string') }))
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdInvitationsInvitationIdRevoke = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/invitations/{invitation_id}/revoke',
    tags: ['Organization Invitations'],
    summary: 'Revoke a pending organization invitation',
    description:
      'Use this request to revoke a previously issued organization invitation.\nRevoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation.\nOnly organization invitations with "pending" status can be revoked.\nThe request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation.\nOnly users with "admin" role can revoke invitations.',
    successDescription: 'An organization invitation',
  })
  .input(
    type({
      organization_id: type('string'),
      invitation_id: type('string'),
      'requesting_user_id?': type('string | null').describe(
        'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
      ),
    }),
  )
  .output(OrganizationInvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdMemberships = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/memberships',
    tags: ['Organization Memberships'],
    summary: 'Get a list of all members of an organization',
    description: 'Retrieves all user memberships for the given organization',
    successDescription: 'A list of organization memberships',
  })
  .input(
    type({
      organization_id: type('string'),
      'order_by?': type('string'),
      'user_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'email_address?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'phone_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'username?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'web3_wallet?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'role?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': type('string'),
      'email_address_query?': type('string'),
      'phone_number_query?': type('string'),
      'username_query?': type('string'),
      'name_query?': type('string'),
      'last_active_at_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'last_active_at_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_at_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_at_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdMemberships = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/memberships',
    tags: ['Organization Memberships'],
    summary: 'Create a new organization membership',
    description:
      "Adds a user as a member to the given organization.\nOnly users in the same instance as the organization can be added as members.\n\nThis organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don't explicitly set a\ndifferent organization as active before then.",
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id: type('string'),
      user_id: type('string').describe(
        'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
      ),
      role: type('string').describe('The role that the new member will have in the organization.'),
      'public_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
      ),
      'private_metadata?': type('unknown | null').describe(
        'Metadata saved on the organization membership that is only visible to your backend.',
      ),
    }),
  )
  .output(OrganizationMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdMembershipsUserId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organization_id}/memberships/{user_id}',
    tags: ['Organization Memberships'],
    summary: 'Remove a member from an organization',
    description: 'Removes the given membership from the organization',
    successDescription: 'Success',
  })
  .input(type({ organization_id: type('string'), user_id: type('string') }))
  .output(OrganizationMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdMembershipsUserId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organization_id}/memberships/{user_id}',
    tags: ['Organization Memberships'],
    summary: 'Update an organization membership',
    description: 'Updates the properties of an existing organization membership',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id: type('string'),
      user_id: type('string'),
      role: type('string').describe('The new role of the given membership.'),
    }),
  )
  .output(OrganizationMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdMembershipsUserIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organization_id}/memberships/{user_id}/metadata',
    tags: ['Organization Memberships'],
    summary: 'Merge and update organization membership metadata',
    description:
      "Update an organization membership's metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.",
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id: type('string'),
      user_id: type('string'),
      'public_metadata?': type('unknown').describe(
        'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
      ),
      'private_metadata?': type('unknown').describe(
        'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
      ),
    }),
  )
  .output(OrganizationMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationIdDomains = os
  .route({
    method: 'GET',
    path: '/organizations/{organization_id}/domains',
    tags: ['Organization Domains'],
    summary: 'Get a list of all domains of an organization.',
    description: 'Get a list of all domains of an organization.',
    successDescription: 'A list of organization domains',
  })
  .input(
    type({
      organization_id: type('string'),
      'verified?': type('string'),
      'enrollment_mode?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(OrganizationDomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdDomains = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/domains',
    tags: ['Organization Domains'],
    summary: 'Create a new organization domain.',
    description:
      'Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.',
    successDescription: 'An organization domain',
  })
  .input(
    type({
      organization_id: type('string'),
      'name?': type('string').describe('The name of the new domain'),
      'enrollment_mode?': type('string').describe(
        'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
      ),
      'verified?': type('boolean | null').describe(
        "The status of domain's verification. Defaults to true",
      ),
    }),
  )
  .output(OrganizationDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationIdDomainsDomainId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organization_id}/domains/{domain_id}',
    tags: ['Organization Domains'],
    summary: 'Remove a domain from an organization.',
    description: 'Removes the given domain from the organization.',
    successDescription: 'Deleted Object',
  })
  .input(type({ organization_id: type('string'), domain_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationIdDomainsDomainId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organization_id}/domains/{domain_id}',
    tags: ['Organization Domains'],
    summary: 'Update an organization domain.',
    description: 'Updates the properties of an existing organization domain.',
    successDescription: 'An organization domain',
  })
  .input(
    type({
      organization_id: type('string'),
      domain_id: type('string'),
      'enrollment_mode?': type('string | null').describe(
        'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
      ),
      'verified?': type('boolean | null').describe("The status of the domain's verification"),
    }),
  )
  .output(OrganizationDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership = os
  .route({
    method: 'POST',
    path: '/organizations/{organization_id}/domains/{domain_id}/verify_ownership',
    tags: ['Organization Domains'],
    summary: "Mark an organization domain's ownership as verified",
    description:
      "Flips the organization domain's ownership state to verified via the\nmanual override path, bypassing the self-serve TXT DNS challenge. The\ndomain row records strategy=`manual_override` and an\n`organization_domain.ownership_verified` audit event is emitted with the\nsame strategy.\n\nIdempotent: re-calling on an already-verified domain returns the current\nownership state without re-emitting the audit event.",
    successDescription: 'An organization domain',
  })
  .input(type({ organization_id: type('string'), domain_id: type('string') }))
  .output(OrganizationDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
