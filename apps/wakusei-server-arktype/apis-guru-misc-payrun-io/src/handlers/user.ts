import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, TagSchema, UserSchema } from '../components'

export const getUserUserId = os
  .route({
    method: 'GET',
    path: '/User/{UserId}',
    tags: ['User'],
    summary: 'Gets the user object',
    description: 'Gets the user object for application',
    successDescription: 'The user object.',
  })
  .input(type({ UserId: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserId = os
  .route({
    method: 'PUT',
    path: '/User/{UserId}',
    tags: ['User'],
    summary: 'Puts user object',
    description: 'Puts the user object into the specified resource location',
    successDescription: 'The user object.',
  })
  .input(type({ UserId: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserId = os
  .route({
    method: 'DELETE',
    path: '/User/{UserId}',
    tags: ['User'],
    summary: 'Deletes the user object',
    description: 'Deletes the user object from the application',
  })
  .input(type({ UserId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserUserId = os
  .route({
    method: 'PATCH',
    path: '/User/{UserId}',
    tags: ['User'],
    summary: 'Patch user object',
    description: 'Patch the user object at the specified resource location',
    successDescription: 'The user object.',
  })
  .input(type({ UserId: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdPermissions = os
  .route({
    method: 'GET',
    path: '/User/{UserId}/Permissions',
    tags: ['Permission', 'User'],
    summary: 'Gets the user permissions',
    description: 'Gets the user permission instances',
    successDescription: 'The link collection object.',
  })
  .input(type({ UserId: type('string') }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdTagTagId = os
  .route({
    method: 'GET',
    path: '/User/{UserId}/Tag/{TagId}',
    tags: ['Tagging', 'User'],
    summary: 'Get user tag',
    description: 'Gets a tag from the user',
    successDescription: 'The tag object.',
  })
  .input(type({ UserId: type('string'), TagId: type('string') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUserUserIdTagTagId = os
  .route({
    method: 'PUT',
    path: '/User/{UserId}/Tag/{TagId}',
    tags: ['Tagging', 'User'],
    summary: 'Insert user tag',
    description: 'Inserts a tag on the user',
    successDescription: 'The tag object.',
  })
  .input(type({ UserId: type('string'), TagId: type('string') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserIdTagTagId = os
  .route({
    method: 'DELETE',
    path: '/User/{UserId}/Tag/{TagId}',
    tags: ['Tagging', 'User'],
    summary: 'Delete user tag',
    description: 'Deletes a tag from the user',
  })
  .input(type({ UserId: type('string'), TagId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserIdTags = os
  .route({
    method: 'GET',
    path: '/User/{UserId}/Tags',
    tags: ['Tagging', 'User'],
    summary: 'Get tags from user',
    description: 'Gets all tags from the user',
    successDescription: 'The link collection object.',
  })
  .input(type({ UserId: type('string') }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
