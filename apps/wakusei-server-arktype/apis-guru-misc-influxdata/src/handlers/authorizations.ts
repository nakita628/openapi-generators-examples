import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'userID?': type('string'),
      'user?': type('string'),
      'orgID?': type('string'),
      'org?': type('string'),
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
  .input(type({ authID: type('string') }))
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
  .input(type({ authID: type('string') }))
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
    type({
      authID: type('string'),
      'description?': type('string').describe('A description of the token.'),
      'status?': type("'active' | 'inactive'").describe(
        'If inactive the token is inactive and requests using the token will be rejected.',
      ),
    }),
  )
  .output(AuthorizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
