import { os } from '@orpc/server'
import { type } from 'arktype'
import { PermissionTypeSchema } from '../components'

export const getPermissionTypes = os
  .route({
    method: 'GET',
    path: '/permission_types',
    tags: ['Permissions'],
    summary: 'Permissions: List Permission Types',
    description: 'Returns a list of possible user permission types',
    successDescription: 'Array of all possible permission types',
  })
  .output(type(PermissionTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
