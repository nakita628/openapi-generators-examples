import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

export const getPermissionPermissionId = os
  .route({
    method: 'GET',
    path: '/Permission/{PermissionId}',
    tags: ['Permission'],
    summary: 'Gets the permission object',
    description: 'Gets the permission object for application',
    successDescription: 'The permission object.',
  })
  .input(type({ PermissionId: type('string') }))
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPermissionPermissionId = os
  .route({
    method: 'PUT',
    path: '/Permission/{PermissionId}',
    tags: ['Permission'],
    summary: 'Puts permisson object',
    description: 'Puts the permission object into the specified resource location',
    successDescription: 'The permission object.',
  })
  .input(type({ PermissionId: type('string') }))
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionPermissionId = os
  .route({
    method: 'DELETE',
    path: '/Permission/{PermissionId}',
    tags: ['Permission'],
    summary: 'Deletes the permission object',
    description: 'Deletes the permission object from the application',
  })
  .input(type({ PermissionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissionPermissionId = os
  .route({
    method: 'PATCH',
    path: '/Permission/{PermissionId}',
    tags: ['Permission'],
    summary: 'Patch permission object',
    description: 'Patch the permission object at the specified resource location',
    successDescription: 'The permission object.',
  })
  .input(type({ PermissionId: type('string') }))
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionPermissionIdTagTagId = os
  .route({
    method: 'GET',
    path: '/Permission/{PermissionId}/Tag/{TagId}',
    tags: ['Tagging', 'Permission'],
    summary: 'Get Permission tag',
    description: 'Gets a tag from the Permission',
    successDescription: 'The tag object.',
  })
  .input(type({ PermissionId: type('string'), TagId: type('string') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPermissionPermissionIdTagTagId = os
  .route({
    method: 'PUT',
    path: '/Permission/{PermissionId}/Tag/{TagId}',
    tags: ['Tagging', 'Permission'],
    summary: 'Insert Permission tag',
    description: 'Inserts a tag on the Permission',
    successDescription: 'The tag object.',
  })
  .input(type({ PermissionId: type('string'), TagId: type('string') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionPermissionIdTagTagId = os
  .route({
    method: 'DELETE',
    path: '/Permission/{PermissionId}/Tag/{TagId}',
    tags: ['Tagging', 'Permission'],
    summary: 'Delete Permission tag',
    description: 'Deletes a tag from the Permission',
  })
  .input(type({ PermissionId: type('string'), TagId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionPermissionIdTags = os
  .route({
    method: 'GET',
    path: '/Permission/{PermissionId}/Tags',
    tags: ['Tagging', 'Permission'],
    summary: 'Get tags from Permission',
    description: 'Gets all tags from the Permission',
    successDescription: 'The link collection object.',
  })
  .input(type({ PermissionId: type('string') }))
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
