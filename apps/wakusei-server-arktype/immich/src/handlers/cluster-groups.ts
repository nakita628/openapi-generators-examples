import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClusterGroupRequestResponseDtoSchema, UserResponseDtoSchema } from '../components'

export const getClusterGroupsRequests = os
  .route({
    method: 'GET',
    path: '/cluster-groups/requests',
    tags: ['Cluster groups'],
    summary: 'Retrieve cluster group requests',
    description: 'Retrieve the pending requests for the current user to join a cluster group.',
  })
  .output(type(ClusterGroupRequestResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterGroupsRequestsId = os
  .route({
    method: 'DELETE',
    path: '/cluster-groups/requests/{id}',
    tags: ['Cluster groups'],
    summary: 'Decline a cluster group request',
    description: 'Delete a pending request to join a cluster group.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterGroupsRequestsIdAccept = os
  .route({
    method: 'POST',
    path: '/cluster-groups/requests/{id}/accept',
    tags: ['Cluster groups'],
    summary: 'Accept a cluster group request',
    description: 'Join the cluster group the request was created for.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterGroupsIdLeave = os
  .route({
    method: 'POST',
    path: '/cluster-groups/{id}/leave',
    tags: ['Cluster groups'],
    summary: 'Leave a cluster group',
    description: 'Move the current user into a new cluster group of their own.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterGroupsIdRegeneratePeople = os
  .route({
    method: 'POST',
    path: '/cluster-groups/{id}/regenerate-people',
    tags: ['Cluster groups'],
    summary: 'Regenerate people of users in cluster group',
    description: 'Forcefully re-run facial recognition for all faces of users in this group.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterGroupsIdRequests = os
  .route({
    method: 'GET',
    path: '/cluster-groups/{id}/requests',
    tags: ['Cluster groups'],
    summary: 'Retrieve the requests sent by a cluster group',
    description: 'Retrieve the pending requests for other users to join the cluster group.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(ClusterGroupRequestResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterGroupsIdRequests = os
  .route({
    method: 'PUT',
    path: '/cluster-groups/{id}/requests',
    tags: ['Cluster groups'],
    summary: 'Create a cluster group request',
    description: 'Ask another user to join the cluster group of the current user.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      userId: type('string.uuid')
        .and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .describe('User to invite into the cluster group'),
    }),
  )
  .output(ClusterGroupRequestResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterGroupsIdUsers = os
  .route({
    method: 'GET',
    path: '/cluster-groups/{id}/users',
    tags: ['Cluster groups'],
    summary: 'Retrieve the users of a cluster group',
    description: 'Retrieve the users that are a member of the cluster group.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(type(UserResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
