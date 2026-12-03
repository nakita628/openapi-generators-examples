import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetCustomPermissionResponseSchema, ListPermissionsResponseSchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['Permissions V2'],
    summary: 'List permissions',
    description: 'Lists all available permissions',
    successDescription: 'Successful response',
  })
  .output(ListPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionsId = os
  .route({
    method: 'GET',
    path: '/permissions/{id}',
    tags: ['Permissions V2'],
    summary: 'Get permission',
    description: 'Gets custom permission',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('Permission ID'), v.metadata({ writeOnly: true })),
    }),
  )
  .output(GetCustomPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
