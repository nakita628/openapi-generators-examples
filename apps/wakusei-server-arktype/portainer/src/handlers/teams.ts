import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'onlyLedTeams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'environmentId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PortainerTeamSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Name?': type('string').describe('Name'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PortainerTeamMembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
