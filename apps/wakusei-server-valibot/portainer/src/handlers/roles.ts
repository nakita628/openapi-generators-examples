import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PortainerRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
