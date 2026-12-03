import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
} from '../components'

export const getHubCollaborations = os
  .route({
    method: 'GET',
    path: '/hub_collaborations',
    tags: ['Box Hub Collaborations'],
    summary: 'Get Box Hub collaborations',
    description: 'Retrieves all collaborations for a Box Hub.',
    successDescription: 'Retrieves the collaborations associated with the specified Box Hub.',
  })
  .input(
    type({
      hub_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(HubCollaborationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHubCollaborations = os
  .route({
    method: 'POST',
    path: '/hub_collaborations',
    tags: ['Box Hub Collaborations'],
    summary: 'Create Box Hub collaboration',
    description:
      'Adds a collaboration for a single user or a single group to a Box Hub.\n\nCollaborations can be created using email address, user IDs, or group IDs.',
    successStatus: 201,
    successDescription: 'Returns a new Box Hub collaboration object.',
  })
  .input(HubCollaborationCreateRequestSchema)
  .output(HubCollaborationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHubCollaborationsHubCollaborationId = os
  .route({
    method: 'GET',
    path: '/hub_collaborations/{hub_collaboration_id}',
    tags: ['Box Hub Collaborations'],
    summary: 'Get Box Hub collaboration by collaboration ID',
    description: 'Retrieves details for a Box Hub collaboration by collaboration ID.',
    successDescription: 'Returns a Box Hub collaboration object.',
  })
  .input(type({ hub_collaboration_id: type('string') }))
  .output(HubCollaborationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHubCollaborationsHubCollaborationId = os
  .route({
    method: 'PUT',
    path: '/hub_collaborations/{hub_collaboration_id}',
    tags: ['Box Hub Collaborations'],
    summary: 'Update Box Hub collaboration',
    description: 'Updates a Box Hub collaboration.\nCan be used to change the Box Hub role.',
    successDescription: 'Returns an updated Box Hub collaboration object.',
  })
  .input(
    type({
      hub_collaboration_id: type('string'),
      'role?': type('string').describe(
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      ),
    }),
  )
  .output(HubCollaborationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHubCollaborationsHubCollaborationId = os
  .route({
    method: 'DELETE',
    path: '/hub_collaborations/{hub_collaboration_id}',
    tags: ['Box Hub Collaborations'],
    summary: 'Remove Box Hub collaboration',
    description: 'Deletes a single Box Hub collaboration.',
    successStatus: 204,
    successDescription:
      'A blank response is returned if the Box Hub collaboration was\nsuccessfully deleted.',
  })
  .input(type({ hub_collaboration_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
