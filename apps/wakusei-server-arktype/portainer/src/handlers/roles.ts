import { os } from '@orpc/server'
import { type } from 'arktype'
import { PortainerRoleSchema } from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['roles'],
    summary: 'List roles',
    description: 'List all roles available for use\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .output(type(PortainerRoleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
