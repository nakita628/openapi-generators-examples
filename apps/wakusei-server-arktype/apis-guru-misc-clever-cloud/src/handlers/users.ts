import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema, UserSchema } from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['all', 'users'],
    successDescription: 'createUser\ncreateUserFromForm',
  })
  .input(
    type({
      'invitationKey?': type('string'),
      'addonBetaInvitationKey?': type('string'),
      'email?': type('string'),
      'pass?': type('string'),
      'url_next?': type('string'),
      'terms?': type('string'),
      'address?': type('string'),
      'city?': type('string'),
      'country?': type('string'),
      'lang?': type('string'),
      'name?': type('string'),
      password: type('string'),
      'phone?': type('string'),
      'zipcode?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['all', 'users'],
    successDescription: 'getUser',
  })
  .input(type({ id: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdApplications = os
  .route({
    method: 'GET',
    path: '/users/{id}/applications',
    tags: ['all', 'applications', 'users'],
    successDescription: 'getApplications',
  })
  .input(type({ id: type('string') }))
  .output(type(ApplicationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGitInfo = os
  .route({
    method: 'GET',
    path: '/users/{userId}/git-info',
    tags: ['all', 'users'],
    successDescription: 'getGitInfo',
  })
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
