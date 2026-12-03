import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScoreDetailsSchema, UserPublicSchema } from '../components'

export const getUsersUser = os
  .route({
    method: 'GET',
    path: '/users/{user}',
    tags: ['User'],
    summary: 'Get a public user profile',
    description: 'Get a public profile of a Flat User.\n',
    successDescription: 'The user public details',
  })
  .input(type({ user: type('string') }))
  .output(UserPublicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserLikes = os
  .route({
    method: 'GET',
    path: '/users/{user}/likes',
    tags: ['User', 'Score'],
    summary: 'List liked scores',
    successDescription: 'List of liked scores',
  })
  .input(
    type({
      user: type('string'),
      'ids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ScoreDetailsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserScores = os
  .route({
    method: 'GET',
    path: '/users/{user}/scores',
    tags: ['User', 'Score'],
    summary: "List user's scores",
    description:
      'Get the list of public scores owned by a User.\n\n**DEPRECATED**: Please note that the current behavior will be deprecrated on **2019-01-01**.\nThis method will no longer list private and shared scores, but only public scores of a Flat account.\nIf you want to access to private scores, please use the [Collections API](#tag/Collection) instead.\n',
    successDescription: 'The user scores',
  })
  .input(type({ user: type('string'), 'parent?': type('string') }))
  .output(type(ScoreDetailsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
