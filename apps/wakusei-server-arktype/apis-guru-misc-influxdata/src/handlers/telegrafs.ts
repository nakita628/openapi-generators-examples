import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
} from '../components'

export const getTelegrafs = os
  .route({
    method: 'GET',
    path: '/telegrafs',
    tags: ['Telegrafs'],
    summary: 'List all Telegraf configurations',
    successDescription: 'A list of Telegraf configurations',
  })
  .input(type({ 'orgID?': type('string') }))
  .output(TelegrafsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelegrafs = os
  .route({
    method: 'POST',
    path: '/telegrafs',
    tags: ['Telegrafs'],
    summary: 'Create a Telegraf configuration',
    successStatus: 201,
    successDescription: 'Telegraf configuration created',
  })
  .input(TelegrafRequestSchema)
  .output(TelegrafSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelegrafsTelegrafID = os
  .route({
    method: 'GET',
    path: '/telegrafs/{telegrafID}',
    tags: ['Telegrafs'],
    summary: 'Retrieve a Telegraf configuration',
    successDescription: 'Telegraf configuration details',
  })
  .input(type({ telegrafID: type('string') }))
  .output(TelegrafSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTelegrafsTelegrafID = os
  .route({
    method: 'PUT',
    path: '/telegrafs/{telegrafID}',
    tags: ['Telegrafs'],
    summary: 'Update a Telegraf configuration',
    successDescription: 'An updated Telegraf configurations',
  })
  .input(
    type({
      telegrafID: type('string'),
      'config?': type('string'),
      'description?': type('string'),
      'metadata?': type({ 'buckets?': 'string[]' }),
      'name?': type('string'),
      'orgID?': type('string'),
    }),
  )
  .output(TelegrafSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTelegrafsTelegrafID = os
  .route({
    method: 'DELETE',
    path: '/telegrafs/{telegrafID}',
    tags: ['Telegrafs'],
    summary: 'Delete a Telegraf configuration',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ telegrafID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelegrafsTelegrafIDLabels = os
  .route({
    method: 'GET',
    path: '/telegrafs/{telegrafID}/labels',
    tags: ['Telegrafs'],
    summary: 'List all labels for a Telegraf config',
    successDescription: 'A list of all labels for a Telegraf config',
  })
  .input(type({ telegrafID: type('string') }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelegrafsTelegrafIDLabels = os
  .route({
    method: 'POST',
    path: '/telegrafs/{telegrafID}/labels',
    tags: ['Telegrafs'],
    summary: 'Add a label to a Telegraf config',
    successStatus: 201,
    successDescription: 'The label added to the Telegraf config',
  })
  .input(type({ telegrafID: type('string'), 'labelID?': type('string') }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTelegrafsTelegrafIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/telegrafs/{telegrafID}/labels/{labelID}',
    tags: ['Telegrafs'],
    summary: 'Delete a label from a Telegraf config',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ telegrafID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelegrafsTelegrafIDMembers = os
  .route({
    method: 'GET',
    path: '/telegrafs/{telegrafID}/members',
    tags: ['Telegrafs'],
    summary: 'List all users with member privileges for a Telegraf config',
    successDescription: 'A list of Telegraf config members',
  })
  .input(type({ telegrafID: type('string') }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelegrafsTelegrafIDMembers = os
  .route({
    method: 'POST',
    path: '/telegrafs/{telegrafID}/members',
    tags: ['Telegrafs'],
    summary: 'Add a member to a Telegraf config',
    successStatus: 201,
    successDescription: 'Member added to Telegraf config',
  })
  .input(type({ telegrafID: type('string'), id: type('string'), 'name?': type('string') }))
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTelegrafsTelegrafIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/telegrafs/{telegrafID}/members/{userID}',
    tags: ['Telegrafs'],
    summary: 'Remove a member from a Telegraf config',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(type({ userID: type('string'), telegrafID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTelegrafsTelegrafIDOwners = os
  .route({
    method: 'GET',
    path: '/telegrafs/{telegrafID}/owners',
    tags: ['Telegrafs'],
    summary: 'List all owners of a Telegraf configuration',
    successDescription: 'Returns Telegraf configuration owners as a ResourceOwners list',
  })
  .input(type({ telegrafID: type('string') }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTelegrafsTelegrafIDOwners = os
  .route({
    method: 'POST',
    path: '/telegrafs/{telegrafID}/owners',
    tags: ['Telegrafs'],
    summary: 'Add an owner to a Telegraf configuration',
    successStatus: 201,
    successDescription:
      'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
  })
  .input(type({ telegrafID: type('string'), id: type('string'), 'name?': type('string') }))
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTelegrafsTelegrafIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/telegrafs/{telegrafID}/owners/{userID}',
    tags: ['Telegrafs'],
    summary: 'Remove an owner from a Telegraf config',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(type({ userID: type('string'), telegrafID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
