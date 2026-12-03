import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PortainerTeamMembershipSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Role: v.pipe(
        v.union([v.literal(1), v.literal(2)]),
        v.description('Role for the user inside the team (1 for leader and 2 for regular member)'),
        v.metadata({ examples: [1] }),
      ),
      TeamID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Team identifier'),
        v.metadata({ examples: [1] }),
      ),
      UserID: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('User identifier'),
        v.metadata({ examples: [1] }),
      ),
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
