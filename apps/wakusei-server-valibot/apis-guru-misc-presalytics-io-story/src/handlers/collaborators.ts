import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(PermissionTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
