import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, LinkSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/Users',
    tags: ['User'],
    summary: 'Gets all user objects',
    description: 'Gets all user objects for application',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/Users',
    tags: ['User'],
    summary: 'Post user object',
    description: 'Post the new user object into the application',
    successDescription: 'The link object.',
  })
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTagTagId = os
  .route({
    method: 'GET',
    path: '/Users/Tag/{TagId}',
    tags: ['Tagging', 'User'],
    summary: 'Get links to tagged users',
    description: 'Gets the users with the specified tag',
    successDescription: 'The link collection object.',
  })
  .input(type({ TagId: type('string') }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTags = os
  .route({
    method: 'GET',
    path: '/Users/Tags',
    tags: ['Tagging', 'User'],
    summary: 'Get all user tags',
    description: 'Get all tags from all users',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
