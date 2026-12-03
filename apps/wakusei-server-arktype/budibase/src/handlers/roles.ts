import { os } from '@orpc/server'
import { RolesAssignSchema, RolesOutputSchema, RolesUnAssignSchema } from '../components'

export const postRolesAssign = os
  .route({
    method: 'POST',
    path: '/roles/assign',
    tags: ['roles'],
    summary: 'Assign a role to a list of users',
    description: 'This is a business/enterprise only endpoint',
    successDescription: 'Returns a list of updated user IDs',
  })
  .input(RolesAssignSchema)
  .output(RolesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRolesUnassign = os
  .route({
    method: 'POST',
    path: '/roles/unassign',
    tags: ['roles'],
    summary: 'Un-assign a role from a list of users',
    description: 'This is a business/enterprise only endpoint',
    successDescription: 'Returns a list of updated user IDs',
  })
  .input(RolesUnAssignSchema)
  .output(RolesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
