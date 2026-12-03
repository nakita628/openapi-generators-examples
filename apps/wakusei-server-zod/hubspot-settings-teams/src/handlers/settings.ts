import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchResponseTeamMemberResponseSchema,
  CollectionResponseTeamMemberResponseForwardPagingSchema,
  CollectionResponseTeamResponseForwardPagingSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamMemberResponseSchema,
  TeamResponseSchema,
} from '../components'

export const getSettingsTeams202609 = os
  .route({
    method: 'GET',
    path: '/settings/teams/2026-09',
    tags: ['Basic'],
    summary: 'List teams',
    description:
      "Retrieve a list of teams from your HubSpot account. This endpoint allows you to paginate through the teams using the 'limit' and 'after' query parameters. It is useful for obtaining an overview of all teams configured in the account.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseTeamResponseForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTeams202609 = os
  .route({
    method: 'POST',
    path: '/settings/teams/2026-09',
    tags: ['Basic'],
    summary: 'Create Team',
    description:
      "Create a new team in your HubSpot account. This endpoint allows you to define the team's name, parent team, and members. The request body must include the team's name and members. Upon successful creation, the response will include the URL of the newly created team resource.",
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(TeamCreateRequestSchema)
  .output(TeamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTeams202609TeamId = os
  .route({
    method: 'GET',
    path: '/settings/teams/2026-09/{teamId}',
    tags: ['Basic'],
    summary: 'Retrieve team',
    description:
      "Retrieve detailed information about a specific team in your HubSpot account using the team's unique identifier. This endpoint is useful for accessing the team's properties, such as its name and parent team ID, to manage or display team-related data.",
    successDescription: 'successful operation',
  })
  .input(z.object({ teamId: z.string().meta({ examples: [null] }) }))
  .output(TeamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsTeams202609TeamId = os
  .route({
    method: 'DELETE',
    path: '/settings/teams/2026-09/{teamId}',
    tags: ['Basic'],
    summary: 'Delete team',
    description:
      "Delete a specific team from your HubSpot account using the team's unique identifier. This operation will remove the team and its associated data. Ensure that you have the necessary permissions to perform this action.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ teamId: z.string().meta({ examples: [null] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettingsTeams202609TeamId = os
  .route({
    method: 'PATCH',
    path: '/settings/teams/2026-09/{teamId}',
    tags: ['Basic'],
    summary: 'Update team',
    description:
      "Update the details of a specific team in your HubSpot account. This endpoint allows you to modify the team's information, such as its name or parent team ID. Ensure that the teamId provided in the path is correct, as it identifies the team to be updated.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: [null] }),
      name: z
        .object({})
        .meta({
          description: 'An object representing the new name for the team.',
          examples: [null],
        }),
      parentTeamId: z
        .object({})
        .meta({
          description:
            'An object representing the ID of the parent team to which this team will be associated.',
          examples: [null],
        }),
    }),
  )
  .output(TeamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSettingsTeams202609TeamIdMembers = os
  .route({
    method: 'GET',
    path: '/settings/teams/2026-09/{teamId}/members',
    tags: ['Basic'],
    summary: 'List members',
    description:
      "Retrieve a list of members for a specified team in your HubSpot account. This endpoint allows you to paginate through the team members using the 'limit' and 'after' query parameters. It is useful for managing and viewing team compositions and roles within your organization.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseTeamMemberResponseForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTeams202609TeamIdMembers = os
  .route({
    method: 'POST',
    path: '/settings/teams/2026-09/{teamId}/members',
    tags: ['Basic'],
    summary: 'Add Team Members',
    description:
      'Assign new members to a specific team in your HubSpot account. This endpoint allows you to add users to a team by specifying their user IDs and roles. It is useful for managing team compositions and ensuring the right users have access to team resources.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: [null] }),
      type: z
        .enum(['DEFAULT', 'EXTRA'])
        .meta({
          description:
            "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
          examples: [null],
        }),
      userId: z
        .string()
        .meta({
          description:
            'The unique identifier for the user being assigned to the team. It is a string.',
          examples: [null],
        }),
    }),
  )
  .output(TeamMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSettingsTeams202609TeamIdMembersBatch = os
  .route({
    method: 'POST',
    path: '/settings/teams/2026-09/{teamId}/members/batch',
    tags: ['Batch'],
    summary: 'Batch assign members',
    description:
      'Assign multiple members to a specific team in a single request. This endpoint allows for efficient management of team memberships by processing multiple assignments at once. It is useful for organizations looking to streamline their team management processes.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: [null] }),
      inputs: z
        .array(TeamMemberAssignmentSchema)
        .meta({
          description:
            "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
          examples: [null],
        }),
    }),
  )
  .output(BatchResponseTeamMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSettingsTeams202609TeamIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/settings/teams/2026-09/{teamId}/members/{userId}',
    tags: ['Basic'],
    summary: 'Delete member',
    description:
      'Remove a specific member from a team in your HubSpot account. This operation requires specifying both the team and user identifiers. It is useful for managing team compositions by removing users who no longer need access or association with a particular team.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      teamId: z.string().meta({ examples: [null] }),
      userId: z.string().meta({ examples: [null] }),
      type: z
        .enum(['DEFAULT', 'EXTRA'])
        .default('DEFAULT')
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
