import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationSchema, UserSchema } from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['all', 'users'],
    successDescription: 'createUser\ncreateUserFromForm',
  })
  .input(
    z.object({
      invitationKey: z.string().exactOptional(),
      addonBetaInvitationKey: z.string().exactOptional(),
      email: z.string().exactOptional(),
      pass: z.string().exactOptional(),
      url_next: z.string().exactOptional(),
      terms: z.string().exactOptional(),
      address: z.string().exactOptional(),
      city: z.string().exactOptional(),
      country: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      name: z.string().exactOptional(),
      password: z.string(),
      phone: z.string().exactOptional(),
      zipcode: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdApplications = os
  .route({
    method: 'GET',
    path: '/users/{id}/applications',
    tags: ['all', 'applications', 'users'],
    successDescription: 'getApplications',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ApplicationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGitInfo = os
  .route({
    method: 'GET',
    path: '/users/{userId}/git-info',
    tags: ['all', 'users'],
    successDescription: 'getGitInfo',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
