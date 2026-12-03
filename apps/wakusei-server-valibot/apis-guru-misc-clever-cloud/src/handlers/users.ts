import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApplicationSchema, UserSchema } from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['all', 'users'],
    successDescription: 'createUser\ncreateUserFromForm',
  })
  .input(
    v.object({
      invitationKey: v.optional(v.string()),
      addonBetaInvitationKey: v.optional(v.string()),
      email: v.optional(v.string()),
      pass: v.optional(v.string()),
      url_next: v.optional(v.string()),
      terms: v.optional(v.string()),
      address: v.optional(v.string()),
      city: v.optional(v.string()),
      country: v.optional(v.string()),
      lang: v.optional(v.string()),
      name: v.optional(v.string()),
      password: v.string(),
      phone: v.optional(v.string()),
      zipcode: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdApplications = os
  .route({
    method: 'GET',
    path: '/users/{id}/applications',
    tags: ['all', 'applications', 'users'],
    successDescription: 'getApplications',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGitInfo = os
  .route({
    method: 'GET',
    path: '/users/{userId}/git-info',
    tags: ['all', 'users'],
    successDescription: 'getGitInfo',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
