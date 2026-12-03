import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateRoleRequestSchema,
  CreateRoleResponseSchema,
  ListRolesResponseSchema,
  ResponseSchema,
} from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Permissions V2'],
    summary: 'List roles',
    description: 'Lists all available roles',
    successDescription: 'Successful response',
  })
  .output(ListRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Permissions V2'],
    summary: 'Create role',
    description: 'Creates custom role',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateRoleRequestSchema)
  .output(CreateRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesName = os
  .route({
    method: 'DELETE',
    path: '/roles/{name}',
    tags: ['Permissions V2'],
    summary: 'Delete role',
    description: 'Deletes custom role',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Role name'), v.metadata({ writeOnly: true })),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
