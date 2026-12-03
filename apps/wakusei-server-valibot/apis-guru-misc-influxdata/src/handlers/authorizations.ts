import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      userID: v.optional(v.string()),
      user: v.optional(v.string()),
      orgID: v.optional(v.string()),
      org: v.optional(v.string()),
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
  .input(v.object({ authID: v.string() }))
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
  .input(v.object({ authID: v.string() }))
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
    v.object({
      authID: v.string(),
      description: v.optional(v.pipe(v.string(), v.description('A description of the token.'))),
      status: v.optional(
        v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description(
            'If inactive the token is inactive and requests using the token will be rejected.',
          ),
        ),
      ),
    }),
  )
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
