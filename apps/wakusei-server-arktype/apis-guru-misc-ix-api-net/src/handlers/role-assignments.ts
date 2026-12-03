import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'contact?': type('string'),
      'role?': type('string'),
    }),
  )
  .output(type(RoleAssignmentSchema).array())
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
  .input(type({ assignment_id: type('string').describe('') }))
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
  .input(type({ assignment_id: type('string').describe('') }))
  .output(RoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
