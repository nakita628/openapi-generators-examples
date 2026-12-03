import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BoardFieldsSchema,
  ClaimableOrganizationsSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  EnterpriseSchema,
  MemberFieldsSchema,
  MemberSchema,
  MembershipSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  TrelloIDSchema,
} from '../components'

export const getEnterprisesId = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}',
    summary: 'Get an Enterprise',
    description: 'Get an enterprise by its ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('all').exactOptional(),
      members: z.string().default('none').exactOptional(),
      member_fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
      member_filter: z.string().default('none').exactOptional(),
      member_sort: z.string().exactOptional(),
      member_sortBy: z.string().default('none').exactOptional(),
      member_sortOrder: z.string().default('id').exactOptional(),
      member_startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      member_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      organizations: z.string().default('none').exactOptional(),
      organization_fields: z.string().default('none').exactOptional(),
      organization_paid_accounts: z.stringbool().default(false).exactOptional(),
      organization_memberships: z.string().default('none').exactOptional(),
    }),
  )
  .output(EnterpriseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdAuditlog = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/auditlog',
    summary: 'Get auditlog data for an Enterprise',
    description:
      "Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is required for this route. \n\n NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions taken in AdminHub, but may not contain the source for those actions.",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(EnterpriseAuditLogSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdAdmins = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/admins',
    summary: 'Get Enterprise admin Members',
    description: "Get an enterprise's admin members.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('fullName, userName').exactOptional(),
    }),
  )
  .output(EnterpriseAdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdSignupUrl = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/signupUrl',
    summary: 'Get signupUrl for Enterprise',
    description: 'Get the signup URL for an enterprise.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      authenticate: z.stringbool().default(false).exactOptional(),
      confirmationAccepted: z.stringbool().default(false).exactOptional(),
      returnUrl: z.url().nullable().default(null).exactOptional(),
      tosAccepted: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ signupUrl: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdMembersQuery = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/members/query',
    summary: 'Get Users of an Enterprise',
    description:
      "Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      licensed: z.stringbool().default(false).exactOptional(),
      deactivated: z.stringbool().default(false).exactOptional(),
      collaborator: z.stringbool().default(false).exactOptional(),
      managed: z.stringbool().exactOptional(),
      admin: z.stringbool().default(false).exactOptional(),
      activeSince: z.string().default('none').exactOptional(),
      inactiveSince: z.string().default('none').exactOptional(),
      search: z.string().default('none').exactOptional(),
      cursor: z.string().default('none').exactOptional(),
    }),
  )
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdMembers = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/members',
    summary: 'Get Members of Enterprise',
    description: 'Get the members of an enterprise.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
      filter: z.string().nullable().exactOptional(),
      sort: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortOrder: z
        .enum(['ascending', 'descending', 'asc', 'desc'])
        .nullable()
        .default(null)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(9999),
        )
        .exactOptional(),
      count: z.string().default('none').exactOptional(),
      organization_fields: z.string().default('displayName').exactOptional(),
      board_fields: z.string().default('name').exactOptional(),
    }),
  )
  .output(z.array(MemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdMembersIdMember = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/members/{idMember}',
    summary: 'Get a Member of Enterprise',
    description: 'Get a specific member of an enterprise by ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
      organization_fields: z.string().default('displayName').exactOptional(),
      board_fields: z.string().default('name').exactOptional(),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdTransferrableOrganizationIdOrganization = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/transferrable/organization/{idOrganization}',
    summary: 'Get whether an organization can be transferred to an enterprise.',
    description: 'Get whether an organization can be transferred to an enterprise.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
  .output(TransferrableOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdTransferrableBulkIdOrganizations = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/transferrable/bulk/{idOrganizations}',
    summary: 'Get a bulk list of organizations that can be transferred to an enterprise.',
    description:
      'Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idOrganizations: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([OrganizationSchema])),
      ),
    }),
  )
  .output(z.array(z.union([TransferrableOrganizationSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterprisesIdEnterpriseJoinRequestBulk = os
  .route({
    method: 'PUT',
    path: '/enterprises/${id}/enterpriseJoinRequest/bulk',
    summary:
      'Decline enterpriseJoinRequests from one organization or a bulk list of organizations.',
    description:
      'Decline enterpriseJoinRequests from one organization or bulk amount of organizations',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idOrganizations: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([OrganizationSchema])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdClaimableOrganizations = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/claimableOrganizations',
    summary: 'Get ClaimableOrganizations of an Enterprise',
    description:
      'Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      activeSince: z.string().exactOptional(),
      inactiveSince: z.string().exactOptional(),
    }),
  )
  .output(ClaimableOrganizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdPendingOrganizations = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/pendingOrganizations',
    summary: 'Get PendingOrganizations of an Enterprise',
    description: 'Get the Workspaces that are pending for the enterprise by ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      activeSince: z.string().exactOptional(),
      inactiveSince: z.string().exactOptional(),
    }),
  )
  .output(z.array(PendingOrganizationsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterprisesIdTokens = os
  .route({
    method: 'POST',
    path: '/enterprises/{id}/tokens',
    summary: 'Create an auth Token for an Enterprise.',
    description: 'Create an auth Token for an Enterprise.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), expiration: z.string().default('none').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdOrganizations = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/organizations',
    summary: 'Get Organizations of an Enterprise',
    description: 'Get the organizations of an enterprise.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: OrganizationFieldsSchema.default('all').exactOptional(),
      filter: z.string().default('all').exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(9999),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterprisesIdOrganizations = os
  .route({
    method: 'PUT',
    path: '/enterprises/{id}/organizations',
    summary: 'Transfer an Organization to an Enterprise.',
    description:
      'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idOrganization: z.string() }))
  .output(z.array(z.union([OrganizationSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterprisesIdMembersIdMemberLicensed = os
  .route({
    method: 'PUT',
    path: '/enterprises/{id}/members/{idMember}/licensed',
    summary: "Update a Member's licensed status",
    description:
      "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema, value: z.stringbool() }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterprisesIdMembersIdMemberDeactivated = os
  .route({
    method: 'PUT',
    path: '/enterprises/{id}/members/{idMember}/deactivated',
    summary: 'Deactivate a Member of an Enterprise.',
    description:
      'Deactivate a Member of an Enterprise.\n\n NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      value: z.stringbool(),
      fields: MemberFieldsSchema.default(
        'avatarHash, fullName, initials, username',
      ).exactOptional(),
      organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
      board_fields: BoardFieldsSchema.default('name').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnterprisesIdAdminsIdMember = os
  .route({
    method: 'PUT',
    path: '/enterprises/{id}/admins/{idMember}',
    summary: 'Update Member to be admin of Enterprise',
    description:
      'Make Member an admin of Enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterprisesIdAdminsIdMember = os
  .route({
    method: 'DELETE',
    path: '/enterprises/{id}/admins/{idMember}',
    summary: 'Remove a Member as admin from Enterprise.',
    description:
      'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterprisesIdOrganizationsIdOrg = os
  .route({
    method: 'DELETE',
    path: '/enterprises/{id}/organizations/{idOrg}',
    summary: 'Delete an Organization from an Enterprise.',
    description: 'Remove an organization from an enterprise.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdOrganizationsBulkIdOrganizations = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/organizations/bulk/{idOrganizations}',
    summary: 'Bulk accept a set of organizations to an Enterprise.',
    description:
      'Accept an array of organizations to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idOrganizations: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([OrganizationSchema])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
