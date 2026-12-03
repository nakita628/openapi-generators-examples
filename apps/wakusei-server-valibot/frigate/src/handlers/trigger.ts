import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      camera_name: v.string(),
      name: v.string(),
      type: TriggerTypeSchema,
      data: v.string(),
      threshold: v.optional(v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5)),
    }),
  )
  .output(v.any())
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
    v.object({
      camera_name: v.string(),
      name: v.string(),
      type: TriggerTypeSchema,
      data: v.string(),
      threshold: v.optional(v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1)), 0.5)),
    }),
  )
  .output(v.any())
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
  .input(v.object({ camera_name: v.string(), name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
