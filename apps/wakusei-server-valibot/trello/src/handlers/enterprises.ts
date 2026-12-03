import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'all')),
      members: v.optional(v.optional(v.string(), 'none')),
      member_fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials, username')),
      member_filter: v.optional(v.optional(v.string(), 'none')),
      member_sort: v.optional(v.string()),
      member_sortBy: v.optional(v.optional(v.string(), 'none')),
      member_sortOrder: v.optional(v.optional(v.string(), 'id')),
      member_startIndex: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      member_count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      organizations: v.optional(v.optional(v.string(), 'none')),
      organization_fields: v.optional(v.optional(v.string(), 'none')),
      organization_paid_accounts: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organization_memberships: v.optional(v.optional(v.string(), 'none')),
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(EnterpriseAuditLogSchema))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'fullName, userName')),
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
    v.object({
      id: TrelloIDSchema,
      authenticate: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      confirmationAccepted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      returnUrl: v.optional(v.optional(v.nullable(v.pipe(v.string(), v.url())), null)),
      tosAccepted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ signupUrl: v.string() })))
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
    v.object({
      id: TrelloIDSchema,
      licensed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      deactivated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      collaborator: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      admin: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      activeSince: v.optional(v.optional(v.string(), 'none')),
      inactiveSince: v.optional(v.optional(v.string(), 'none')),
      search: v.optional(v.optional(v.string(), 'none')),
      cursor: v.optional(v.optional(v.string(), 'none')),
    }),
  )
  .output(v.array(MembershipSchema))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials, username')),
      filter: v.optional(v.nullable(v.string())),
      sort: v.optional(v.string()),
      sortBy: v.optional(v.string()),
      sortOrder: v.optional(
        v.optional(v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])), null),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(9999),
        ),
      ),
      count: v.optional(v.optional(v.string(), 'none')),
      organization_fields: v.optional(v.optional(v.string(), 'displayName')),
      board_fields: v.optional(v.optional(v.string(), 'name')),
    }),
  )
  .output(v.array(MemberSchema))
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
    v.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials, username')),
      organization_fields: v.optional(v.optional(v.string(), 'displayName')),
      board_fields: v.optional(v.optional(v.string(), 'name')),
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
  .input(v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      idOrganizations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([OrganizationSchema])),
      ),
    }),
  )
  .output(v.array(v.union([TransferrableOrganizationSchema])))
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
    v.object({
      id: TrelloIDSchema,
      idOrganizations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([OrganizationSchema])),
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
    v.object({
      id: TrelloIDSchema,
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      activeSince: v.optional(v.string()),
      inactiveSince: v.optional(v.string()),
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
    v.object({
      id: TrelloIDSchema,
      activeSince: v.optional(v.string()),
      inactiveSince: v.optional(v.string()),
    }),
  )
  .output(v.array(PendingOrganizationsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterprisesIdTokens = os
  .route({
    method: 'POST',
    path: '/enterprises/{id}/tokens',
    summary: 'Create an auth Token for an Enterprise.',
    description: 'Create an auth Token for an Enterprise.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), expiration: v.optional(v.optional(v.string(), 'none')) }))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      filter: v.optional(v.optional(v.string(), 'all')),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 9999 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(9999),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(v.array(OrganizationSchema))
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
  .input(v.object({ id: TrelloIDSchema, idOrganization: v.string() }))
  .output(v.array(v.union([OrganizationSchema])))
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
  .input(
    v.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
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
    v.object({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      value: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      fields: v.optional(
        v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
      ),
      organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'displayName')),
      board_fields: v.optional(v.optional(BoardFieldsSchema, 'name')),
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
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
  .input(v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterprisesIdOrganizationsIdOrg = os
  .route({
    method: 'DELETE',
    path: '/enterprises/{id}/organizations/{idOrg}',
    summary: 'Delete an Organization from an Enterprise.',
    description: 'Remove an organization from an enterprise.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      idOrganizations: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([OrganizationSchema])),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
