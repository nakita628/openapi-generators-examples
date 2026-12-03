import { os } from '@orpc/server'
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
    z.object({
      include_members_count: z.stringbool().exactOptional(),
      include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
      query: z.string().exactOptional(),
      user_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      organization_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
    z.object({
      organization_id: z.string(),
      include_members_count: z.stringbool().exactOptional(),
      include_missing_member_with_elevated_permissions: z.stringbool().exactOptional(),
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
  .input(z.object({ organization_id: z.string() }))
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
          description: 'The new slug of the organization, which needs to be unique in the instance',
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
        .meta({ description: 'Whether this organization can configure self-serve enterprise SSO.' })
        .exactOptional(),
      self_serve_directory_sync_enabled: z
        .boolean()
        .nullable()
        .meta({
          description: 'Whether this organization can configure self-serve Directory Sync (SCIM).',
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
  .input(z.object({ organization_id: z.string() }))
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
  .input(z.object({ organization_id: z.string() }))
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
  .input(z.object({ organization_id: z.string() }))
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
  .input(z.object({ organization_id: z.string() }))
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
    z.object({
      organization_id: z.string(),
      status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      email_address: z.string().exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .input(z.object({ organization_id: z.string() }))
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
    z.object({
      organization_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .input(z.object({ organization_id: z.string(), invitation_id: z.string() }))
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
    z.object({
      organization_id: z.string(),
      order_by: z.string().exactOptional(),
      user_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      email_address: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      phone_number: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      username: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      web3_wallet: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      role: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
      email_address_query: z.string().exactOptional(),
      phone_number_query: z.string().exactOptional(),
      username_query: z.string().exactOptional(),
      name_query: z.string().exactOptional(),
      last_active_at_before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      last_active_at_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      created_at_before: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      created_at_after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .input(z.object({ organization_id: z.string(), user_id: z.string() }))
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
    z.object({
      organization_id: z.string(),
      user_id: z.string(),
      role: z.string().meta({ description: 'The new role of the given membership.' }),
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
    z.object({
      organization_id: z.string(),
      verified: z.string().exactOptional(),
      enrollment_mode: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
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
  .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
  .output(OrganizationDomainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
