import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      contact: v.optional(v.string()),
      role: v.optional(v.string()),
    }),
  )
  .output(v.array(RoleAssignmentSchema))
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
  .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
