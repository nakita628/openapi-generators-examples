import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

export const getAuthorizations = os
  .route({
    method: 'GET',
    path: '/authorizations',
    tags: ['Authorizations'],
    summary: 'List all authorizations',
    successDescription: 'A list of authorizations',
  })
  .input(
    z.object({
      userID: z.string().exactOptional(),
      user: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      org: z.string().exactOptional(),
    }),
  )
  .output(AuthorizationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizations = os
  .route({
    method: 'POST',
    path: '/authorizations',
    tags: ['Authorizations'],
    summary: 'Create an authorization',
    successStatus: 201,
    successDescription: 'Authorization created',
  })
  .input(AuthorizationPostRequestSchema)
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthorizationsAuthID = os
  .route({
    method: 'GET',
    path: '/authorizations/{authID}',
    tags: ['Authorizations'],
    summary: 'Retrieve an authorization',
    successDescription: 'Authorization details',
  })
  .input(z.object({ authID: z.string() }))
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthorizationsAuthID = os
  .route({
    method: 'DELETE',
    path: '/authorizations/{authID}',
    tags: ['Authorizations'],
    summary: 'Delete an authorization',
    successStatus: 204,
    successDescription: 'Authorization deleted',
  })
  .input(z.object({ authID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthorizationsAuthID = os
  .route({
    method: 'PATCH',
    path: '/authorizations/{authID}',
    tags: ['Authorizations'],
    summary: 'Update an authorization to be active or inactive',
    successDescription: 'The active or inactie authorization',
  })
  .input(
    z.object({
      authID: z.string(),
      description: z.string().meta({ description: 'A description of the token.' }).exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .default('active')
        .meta({
          description:
            'If inactive the token is inactive and requests using the token will be rejected.',
        })
        .exactOptional(),
    }),
  )
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
