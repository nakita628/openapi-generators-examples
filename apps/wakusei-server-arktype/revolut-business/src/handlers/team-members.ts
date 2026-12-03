import { os } from '@orpc/server'
import { type } from 'arktype'
import { TeamMemberSchema } from '../components'

export const getTeamMembers = os
  .route({
    method: 'GET',
    path: '/team-members',
    tags: ['Teams'],
    summary: 'Retrieve a list of team members',
    description:
      'Get information about all the team members of your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Information about team members of the business',
  })
  .input(
    type({
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    }),
  )
  .output(type(TeamMemberSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamMembers = os
  .route({
    method: 'POST',
    path: '/team-members',
    tags: ['Teams'],
    summary: 'Invite a new member to your business',
    description:
      'Invite a new member to your business account.\n\nWhen you invite a new team member to your business account, an invitation is sent to their email address that you provided in this request.\nTo join your business account, the new team member has to accept this invitation.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 201,
    successDescription: 'Information about the new member',
  })
  .input(
    type({
      email: type('string.email').describe('The email address of the invited member.'),
      role_id: type('string').describe(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
      ),
    }),
  )
  .output(
    type({
      email: type('string.email').describe('The email address of the invited member.'),
      id: type('string').describe('The ID of the invited member.'),
      role_id: type('string').describe(
        'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the member was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the member was last updated.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamMembersTeamMemberId = os
  .route({
    method: 'GET',
    path: '/team-members/{team_member_id}',
    tags: ['Teams'],
    summary: 'Retrieve a team member',
    description:
      'Get information about a specific team member by their ID.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Team member details',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .output(TeamMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamMembersTeamMemberId = os
  .route({
    method: 'DELETE',
    path: '/team-members/{team_member_id}',
    tags: ['Teams'],
    summary: 'Delete a team member',
    description:
      'Delete a specific member of your team.\n\n:::note\nThis action does not delete the person’s Revolut Business user account – it only removes them from your team.\nThey will lose access to your Revolut Business account and team but can still log in to Revolut Business.\nTheir user account will remain linked to any other teams and accounts it’s associated with.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Team member was deleted',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamMembersTeamMemberIdDepartment = os
  .route({
    method: 'PUT',
    path: '/team-members/{team_member_id}/department',
    tags: ['Teams'],
    summary: 'Assign a department to a team member',
    description:
      'Assign a department to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members) and [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Department was assigned to the team member.',
  })
  .input(
    type({
      team_member_id: type('string.uuid'),
      department_id: type('string.uuid').describe(
        'The ID of the department to assign to the team member.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamMembersTeamMemberIdDepartment = os
  .route({
    method: 'DELETE',
    path: '/team-members/{team_member_id}/department',
    tags: ['Teams'],
    summary: 'Remove department from a team member',
    description:
      'Remove the department assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Department was unassigned from the team member.',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamMembersTeamMemberIdManager = os
  .route({
    method: 'PUT',
    path: '/team-members/{team_member_id}/manager',
    tags: ['Teams'],
    summary: 'Assign a manager to a team member',
    description:
      'Assign a manager to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Manager was assigned to the team member.',
  })
  .input(
    type({
      team_member_id: type('string.uuid'),
      manager_id: type('string.uuid').describe(
        'The ID of the manager to assign to the team member.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamMembersTeamMemberIdManager = os
  .route({
    method: 'DELETE',
    path: '/team-members/{team_member_id}/manager',
    tags: ['Teams'],
    summary: 'Remove manager from a team member',
    description:
      'Remove the manager assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Manager was unassigned from the team member.',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamMembersTeamMemberIdRole = os
  .route({
    method: 'PUT',
    path: '/team-members/{team_member_id}/role',
    tags: ['Teams'],
    summary: "Update a team member's role",
    description:
      'Update the role assigned to a specific team member.\n\n:::note\nYou cannot modify the business owner or assign the owner role to another team member.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Role was updated.',
  })
  .input(
    type({
      team_member_id: type('string.uuid'),
      role_id: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe(
          'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamMembersTeamMemberIdSuspend = os
  .route({
    method: 'POST',
    path: '/team-members/{team_member_id}/suspend',
    tags: ['Teams'],
    summary: 'Suspend a team member',
    description:
      'Suspend a specific team member, preventing them from accessing the business.\n\nTo restore access, use the [Unsuspend a team member](#unsuspend-team-member) operation.\n\n:::note\nYou cannot suspend the business owner.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Team member was suspended.',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamMembersTeamMemberIdUnsuspend = os
  .route({
    method: 'POST',
    path: '/team-members/{team_member_id}/unsuspend',
    tags: ['Teams'],
    summary: 'Unsuspend a team member',
    description:
      'Unsuspend a [suspended](#suspend-team-member) team member, restoring their access to the business.\n\n:::note\nYou cannot unsuspend the business owner (the owner cannot be suspended).\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successStatus: 204,
    successDescription: 'Team member was unsuspended.',
  })
  .input(type({ team_member_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
