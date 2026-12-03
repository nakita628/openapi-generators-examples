import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollaboratorBulkUpdateRequestSchema, PermissionTypeSchema } from '../components'

export const postCollaborators = os
  .route({
    method: 'POST',
    path: '/collaborators',
    tags: ['Restricted'],
    summary: 'Collborators: Bulk Update (Admin Only)',
    description: 'Allows for bulk updates on collaborator metadata.  Restricted to internal admins',
    successDescription: 'Array of all possible permission types',
  })
  .input(CollaboratorBulkUpdateRequestSchema)
  .output(type(PermissionTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
