import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PortainerTeamMembershipSchema,
  PortainerTeamSchema,
  TeamsTeamCreatePayloadSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'List teams',
    description:
      'List teams. For non-administrator users, will only list the teams they are member of.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      onlyLedTeams: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      environmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PortainerTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['teams'],
    summary: 'Create a new team',
    description: 'Create a new team.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(TeamsTeamCreatePayloadSchema)
  .output(PortainerTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsId = os
  .route({
    method: 'GET',
    path: '/teams/{id}',
    tags: ['teams'],
    summary: 'Inspect a team',
    description:
      'Retrieve details about a team. Access is only available for administrator and leaders of that team.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(PortainerTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsId = os
  .route({
    method: 'PUT',
    path: '/teams/{id}',
    tags: ['teams'],
    summary: 'Update a team',
    description: 'Update a team.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Name: v.optional(
        v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['developers'] })),
      ),
    }),
  )
  .output(PortainerTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsId = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}',
    tags: ['teams'],
    summary: 'Remove a team',
    description: 'Remove a team.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdMemberships = os
  .route({
    method: 'GET',
    path: '/teams/{id}/memberships',
    tags: ['team_memberships'],
    summary: 'List team memberships',
    description:
      'List team memberships. Access is only available to administrators and team leaders.\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PortainerTeamMembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
