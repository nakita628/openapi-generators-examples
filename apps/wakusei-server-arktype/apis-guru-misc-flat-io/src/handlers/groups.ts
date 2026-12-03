import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

export const getGroupsGroup = os
  .route({
    method: 'GET',
    path: '/groups/{group}',
    tags: ['Group'],
    summary: 'Get group information',
    successDescription: 'The group details',
  })
  .input(type({ group: type('string') }))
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
  .input(type({ group: type('string'), 'parent?': type('string') }))
  .output(type(ScoreDetailsSchema).array())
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
    type({
      group: type('string'),
      'source?': type("'googleClassroom' | 'microsoftGraph' | 'clever'"),
    }),
  )
  .output(type(UserPublicSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
