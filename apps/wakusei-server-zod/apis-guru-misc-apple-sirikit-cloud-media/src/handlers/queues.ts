import { os } from '@orpc/server'
import {
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
} from '../components'

export const postQueuesPlayMedia = os
  .route({ method: 'POST', path: '/queues/playMedia', tags: ['queues'], summary: 'playMedia' })
  .input(PlayMediaRequestSchema)
  .output(QueueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesUpdateActivity = os
  .route({
    method: 'POST',
    path: '/queues/updateActivity',
    tags: ['queues'],
    summary: 'updateActivity',
  })
  .input(UpdateActivityRequestSchema)
  .output(UpdateActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
