import { os } from '@orpc/server'
import { type } from 'arktype'
import { StoragePolicyAssignmentSchema, StoragePolicyAssignmentsSchema } from '../components'

export const getStoragePolicyAssignments = os
  .route({
    method: 'GET',
    path: '/storage_policy_assignments',
    tags: ['Standard and Zones Storage Policy Assignments'],
    summary: 'List storage policy assignments',
    description: 'Fetches all the storage policy assignment for an enterprise or user.',
    successDescription: 'Returns a collection of storage policies for\nthe enterprise or user.',
  })
  .input(
    type({
      'marker?': type('string'),
      resolved_for_type: type("'user' | 'enterprise'"),
      resolved_for_id: type('string'),
    }),
  )
  .output(StoragePolicyAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStoragePolicyAssignments = os
  .route({
    method: 'POST',
    path: '/storage_policy_assignments',
    tags: ['Standard and Zones Storage Policy Assignments'],
    summary: 'Assign storage policy',
    description: 'Creates a storage policy assignment for an enterprise or user.',
    successDescription: 'Returns the new storage policy assignment created.',
  })
  .input(
    type({
      storage_policy: type({
        type: type("'storage_policy'").describe('The type to assign.'),
        id: type('string').describe('The ID of the storage policy to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise.'),
      assigned_to: type({
        type: type("'user' | 'enterprise'").describe('The type to assign the policy to.'),
        id: type('string').describe('The ID of the user or enterprise.'),
      }).describe('The user or enterprise to assign the storage\npolicy to.'),
    }),
  )
  .output(StoragePolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoragePolicyAssignmentsStoragePolicyAssignmentId = os
  .route({
    method: 'GET',
    path: '/storage_policy_assignments/{storage_policy_assignment_id}',
    tags: ['Standard and Zones Storage Policy Assignments'],
    summary: 'Get storage policy assignment',
    description: 'Fetches a specific storage policy assignment.',
    successDescription: 'Returns a storage policy assignment object.',
  })
  .input(type({ storage_policy_assignment_id: type('string') }))
  .output(StoragePolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStoragePolicyAssignmentsStoragePolicyAssignmentId = os
  .route({
    method: 'PUT',
    path: '/storage_policy_assignments/{storage_policy_assignment_id}',
    tags: ['Standard and Zones Storage Policy Assignments'],
    summary: 'Update storage policy assignment',
    description: 'Updates a specific storage policy assignment.',
    successDescription: 'Returns an updated storage policy assignment object.',
  })
  .input(
    type({
      storage_policy_assignment_id: type('string'),
      storage_policy: type({
        type: type("'storage_policy'").describe('The type to assign.'),
        id: type('string').describe('The ID of the storage policy to assign.'),
      }).describe('The storage policy to assign to the user or\nenterprise.'),
    }),
  )
  .output(StoragePolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/storage_policy_assignments/{storage_policy_assignment_id}',
    tags: ['Standard and Zones Storage Policy Assignments'],
    summary: 'Unassign storage policy',
    description:
      "Delete a storage policy assignment.\n\nDeleting a storage policy assignment on a user\nwill have the user inherit the enterprise's default\nstorage policy.\n\nThere is a rate limit for calling this endpoint of only\ntwice per user in a 24 hour time frame.",
    successStatus: 204,
    successDescription:
      'Returns an empty response when the storage policy\nassignment is successfully deleted.',
  })
  .input(type({ storage_policy_assignment_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
