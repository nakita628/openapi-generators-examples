import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      created_before: z.iso
        .datetime({ offset: true })
        .default('the date-time at which the request is made')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(TeamMemberSchema))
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
    z.object({
      email: z.email().meta({ description: 'The email address of the invited member.' }),
      role_id: z
        .string()
        .meta({
          description:
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
        }),
    }),
  )
  .output(
    z.object({
      email: z.email().meta({ description: 'The email address of the invited member.' }),
      id: z.string().meta({ description: 'The ID of the invited member.' }),
      role_id: z
        .string()
        .meta({
          description:
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
        }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time when the member was created.' }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time when the member was last updated.' }),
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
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
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      department_id: z
        .uuid()
        .meta({ description: 'The ID of the department to assign to the team member.' }),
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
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
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      manager_id: z
        .uuid()
        .meta({ description: 'The ID of the manager to assign to the team member.' }),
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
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
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
      role_id: z
        .string()
        .max(40)
        .meta({
          description:
            'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
        }),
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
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
  .input(
    z.object({
      team_member_id: z.uuid().meta({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
