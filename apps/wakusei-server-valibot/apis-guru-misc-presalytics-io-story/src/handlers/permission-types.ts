import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PermissionTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
