import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

export const getGroupsGroup = os
  .route({
    method: 'GET',
    path: '/groups/{group}',
    tags: ['Group'],
    summary: 'Get group information',
    successDescription: 'The group details',
  })
  .input(z.object({ group: z.string() }))
  .output(GroupDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupScores = os
  .route({
    method: 'GET',
    path: '/groups/{group}/scores',
    tags: ['Group', 'Score'],
    summary: "List group's scores",
    description: 'Get the list of scores shared with a group.\n',
    successDescription: "The group's scores",
  })
  .input(z.object({ group: z.string(), parent: z.string().exactOptional() }))
  .output(z.array(ScoreDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupUsers = os
  .route({
    method: 'GET',
    path: '/groups/{group}/users',
    tags: ['Group'],
    summary: "List group's users",
    successDescription: 'The list of users member of the group',
  })
  .input(
    z.object({
      group: z.string(),
      source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional(),
    }),
  )
  .output(z.array(UserPublicSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
