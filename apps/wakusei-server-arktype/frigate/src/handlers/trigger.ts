import { os } from '@orpc/server'
import { type } from 'arktype'
import { TriggerTypeSchema } from '../components'

export const postTriggerEmbedding = os
  .route({
    method: 'POST',
    path: '/trigger/embedding',
    tags: ['Events'],
    summary: 'Create trigger embedding',
    description:
      '**Access:** Admin role required.\n\nCreates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      camera_name: type('string'),
      name: type('string'),
      type: TriggerTypeSchema,
      data: type('string'),
      'threshold?': type('number >= 0 & number <= 1'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTriggerEmbeddingCameraNameName = os
  .route({
    method: 'PUT',
    path: '/trigger/embedding/{camera_name}/{name}',
    tags: ['Events'],
    summary: 'Update trigger embedding',
    description:
      '**Access:** Admin role required.\n\nUpdates a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      camera_name: type('string'),
      name: type('string'),
      type: TriggerTypeSchema,
      data: type('string'),
      'threshold?': type('number >= 0 & number <= 1'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTriggerEmbeddingCameraNameName = os
  .route({
    method: 'DELETE',
    path: '/trigger/embedding/{camera_name}/{name}',
    tags: ['Events'],
    summary: 'Delete trigger embedding',
    description:
      '**Access:** Admin role required.\n\nDeletes a trigger embedding for a specific trigger.\n    Returns a success message or an error if the trigger is not found.',
    successDescription: 'Successful Response',
  })
  .input(type({ camera_name: type('string'), name: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
