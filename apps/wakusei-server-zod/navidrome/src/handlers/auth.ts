import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CredentialsRequestSchema,
  GrantCreatedSchema,
  GrantListSchema,
  LogoutResponseSchema,
  PasswordChangeRequestSchema,
} from '../components'

export const getAuthGrants = os
  .route({
    method: 'GET',
    path: '/auth/grants',
    tags: ['auth'],
    summary: 'List my grants',
    description:
      "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
    successDescription: 'A page of grants.',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(GrantListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthGrantsId = os
  .route({
    method: 'DELETE',
    path: '/auth/grants/{id}',
    tags: ['auth'],
    summary: 'Revoke one of my grants',
    description:
      "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
    successStatus: 204,
    successDescription: 'Revoked.',
  })
  .input(z.object({ id: z.string().max(64) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['auth'],
    summary: 'Log out',
    description:
      'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
    successDescription: 'Logged out.',
  })
  .output(LogoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['auth'],
    summary: 'Log in with a password',
    description:
      'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
    successDescription: 'The new grant.',
  })
  .input(CredentialsRequestSchema)
  .output(GrantCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthSetup = os
  .route({
    method: 'POST',
    path: '/auth/setup',
    tags: ['auth'],
    summary: 'Create the first admin',
    description:
      'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
    successStatus: 201,
    successDescription: 'The admin was created.',
  })
  .input(CredentialsRequestSchema)
  .output(GrantCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPassword = os
  .route({
    method: 'POST',
    path: '/auth/password',
    tags: ['auth'],
    summary: 'Change my password',
    description:
      "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
    successStatus: 204,
    successDescription: 'Password changed.',
  })
  .input(PasswordChangeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
