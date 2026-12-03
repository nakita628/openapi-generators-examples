import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
} from '../components'

export const getTeamMemberships = os
  .route({
    method: 'GET',
    path: '/team_memberships',
    tags: ['team_memberships'],
    summary: 'List team memberships',
    description:
      'List team memberships. Access is only available to administrators and team leaders. Team leaders only see memberships of teams they lead.\n**Access policy**: administrator or team leader',
    successDescription: 'Success',
  })
  .output(type(PortainerTeamMembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamMemberships = os
  .route({
    method: 'POST',
    path: '/team_memberships',
    tags: ['team_memberships'],
    summary: 'Create a new team membership',
    description:
      'Create a new team memberships. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
    successDescription: 'Success',
  })
  .input(TeammembershipsTeamMembershipCreatePayloadSchema)
  .output(PortainerTeamMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamMembershipsId = os
  .route({
    method: 'PUT',
    path: '/team_memberships/{id}',
    tags: ['team_memberships'],
    summary: 'Update a team membership',
    description:
      'Update a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Role: type('1 | 2').describe(
        'Role for the user inside the team (1 for leader and 2 for regular member)',
      ),
      TeamID: type('number.integer').describe('Team identifier'),
      UserID: type('number.integer').describe('User identifier'),
    }),
  )
  .output(PortainerTeamMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamMembershipsId = os
  .route({
    method: 'DELETE',
    path: '/team_memberships/{id}',
    tags: ['team_memberships'],
    summary: 'Remove a team membership',
    description:
      'Remove a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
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
