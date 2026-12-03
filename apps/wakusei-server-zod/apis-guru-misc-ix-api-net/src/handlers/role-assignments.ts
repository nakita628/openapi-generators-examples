import { os } from '@orpc/server'
import * as z from 'zod'
import { RoleAssignmentRequestSchema, RoleAssignmentSchema } from '../components'

export const getRoleAssignments = os
  .route({
    method: 'GET',
    path: '/role-assignments',
    tags: ['role-assignments'],
    description: 'List all role assignments for a contact.',
    successDescription: 'List of: A role assignment for a contact',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      contact: z.string().exactOptional(),
      role: z.string().exactOptional(),
    }),
  )
  .output(z.array(RoleAssignmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleAssignments = os
  .route({
    method: 'POST',
    path: '/role-assignments',
    tags: ['role-assignments'],
    description:
      'Assign a `Role` to a `Contact`.\n\nThe contact needs to have all fields filled, which the\nrole requires. If this is not the case a `400`\n`UnableToFulfill` will be returned.',
    successStatus: 201,
    successDescription: 'A role assignment for a contact',
  })
  .input(RoleAssignmentRequestSchema)
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleAssignmentsAssignmentId = os
  .route({
    method: 'GET',
    path: '/role-assignments/{assignment_id}',
    tags: ['role-assignments'],
    description: 'Get a role assignment for a contact.',
    successDescription: 'A role assignment for a contact',
  })
  .input(z.object({ assignment_id: z.string().meta({ description: '' }) }))
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleAssignmentsAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/role-assignments/{assignment_id}',
    tags: ['role-assignments'],
    description:
      'Remove a role assignment from a contact.\n\nIf the contact is still in use with a given role required,\nthis will yield an `UnableToFulfill` error.',
    successDescription: 'A role assignment for a contact',
  })
  .input(z.object({ assignment_id: z.string().meta({ description: '' }) }))
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
