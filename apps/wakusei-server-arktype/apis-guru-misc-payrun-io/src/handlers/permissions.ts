import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, LinkSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/Permissions',
    tags: ['Permission'],
    summary: 'Gets all permission objects',
    description: 'Gets all permission objects for application',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/Permissions',
    tags: ['Permission'],
    summary: 'Post permisson object',
    description: 'Post the new permission object into the application',
    successDescription: 'The link object.',
  })
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsTagTagId = os
  .route({
    method: 'GET',
    path: '/Permissions/Tag/{TagId}',
    tags: ['Tagging', 'Permission'],
    summary: 'Get links to tagged Permissions',
    description: 'Gets the Permissions with the specified tag',
    successDescription: 'The link collection object.',
  })
  .input(type({ TagId: type('string') }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsTags = os
  .route({
    method: 'GET',
    path: '/Permissions/Tags',
    tags: ['Tagging', 'Permission'],
    summary: 'Get all Permission tags',
    description: 'Get all tags from all Permissions',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
