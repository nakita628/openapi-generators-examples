import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: TrelloIDSchema,
      'fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'member_filter?': type('string'),
      'member_sort?': type('string'),
      'member_sortBy?': type('string'),
      'member_sortOrder?': type('string'),
      'member_startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'member_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organizations?': type('string'),
      'organization_fields?': type('string'),
      'organization_paid_accounts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'organization_memberships?': type('string'),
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
  .input(type({ id: TrelloIDSchema }))
  .output(type(EnterpriseAuditLogSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnterprisesIdAdmins = os
  .route({
    method: 'GET',
    path: '/enterprises/{id}/admins',
    summary: 'Get Enterprise admin Members',
    description: "Get an enterprise's admin members.",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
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
    type({
      id: TrelloIDSchema,
      'authenticate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'confirmationAccepted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'returnUrl?': type('string.url | null'),
      'tosAccepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'signupUrl?': 'string' }))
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
    type({
      id: TrelloIDSchema,
      'licensed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deactivated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'collaborator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'activeSince?': type('string'),
      'inactiveSince?': type('string'),
      'search?': type('string'),
      'cursor?': type('string'),
    }),
  )
  .output(type(MembershipSchema).array())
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
    type({
      id: TrelloIDSchema,
      'fields?': type('string'),
      'filter?': type('string | null'),
      'sort?': type('string'),
      'sortBy?': type('string'),
      'sortOrder?': type("'ascending' | 'descending' | 'asc' | 'desc' | null"),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        ),
      'count?': type('string'),
      'organization_fields?': type('string'),
      'board_fields?': type('string'),
    }),
  )
  .output(type(MemberSchema).array())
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
    type({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      'fields?': type('string'),
      'organization_fields?': type('string'),
      'board_fields?': type('string'),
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
  .input(type({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OrganizationSchema).array(),
      ),
    }),
  )
  .output(type(TransferrableOrganizationSchema).array())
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
    type({
      id: TrelloIDSchema,
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OrganizationSchema).array(),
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
    type({
      id: TrelloIDSchema,
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
      'activeSince?': type('string'),
      'inactiveSince?': type('string'),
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
    type({ id: TrelloIDSchema, 'activeSince?': type('string'), 'inactiveSince?': type('string') }),
  )
  .output(type(PendingOrganizationsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnterprisesIdTokens = os
  .route({
    method: 'POST',
    path: '/enterprises/{id}/tokens',
    summary: 'Create an auth Token for an Enterprise.',
    description: 'Create an auth Token for an Enterprise.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), 'expiration?': type('string') }))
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
    type({
      id: TrelloIDSchema,
      'fields?': OrganizationFieldsSchema,
      'filter?': type('string'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9999',
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
    }),
  )
  .output(type(OrganizationSchema).array())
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
  .input(type({ id: TrelloIDSchema, idOrganization: type('string') }))
  .output(type(OrganizationSchema).array())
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
    type({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: TrelloIDSchema,
      idMember: TrelloIDSchema,
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': MemberFieldsSchema,
      'organization_fields?': OrganizationFieldsSchema,
      'board_fields?': BoardFieldsSchema,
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
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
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
  .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnterprisesIdOrganizationsIdOrg = os
  .route({
    method: 'DELETE',
    path: '/enterprises/{id}/organizations/{idOrg}',
    summary: 'Delete an Organization from an Enterprise.',
    description: 'Remove an organization from an enterprise.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idOrg: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(OrganizationSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
