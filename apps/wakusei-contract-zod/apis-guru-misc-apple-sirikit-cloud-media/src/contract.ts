import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddMediaIntentHandlingInvocationResponseSchema,
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  PlayMediaRequestSchema,
  QueueSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from './components'

export const contract = {
  getConfiguration: oc.route({
    method: 'GET',
    path: '/configuration',
    tags: ['config'],
    summary: 'Configuration Resource',
  }),
  postIntentAddMedia: oc
    .route({ method: 'POST', path: '/intent/addMedia', tags: ['intent'], summary: 'addMedia' })
    .input(z.array(AddMediaIntentHandlingInvocationSchema))
    .output(z.array(AddMediaIntentHandlingInvocationResponseSchema)),
  postIntentPlayMedia: oc
    .route({ method: 'POST', path: '/intent/playMedia', tags: ['intent'], summary: 'playMedia' })
    .input(z.array(PlayMediaIntentHandlingInvocationSchema))
    .output(z.array(PlayMediaIntentHandlingInvocationResponseSchema)),
  postIntentUpdateMediaAffinity: oc
    .route({
      method: 'POST',
      path: '/intent/updateMediaAffinity',
      tags: ['intent'],
      summary: 'updateMediaAffinity',
    })
    .input(z.array(UpdateMediaAffinityIntentHandlingInvocationSchema))
    .output(z.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema)),
  postQueuesPlayMedia: oc
    .route({ method: 'POST', path: '/queues/playMedia', tags: ['queues'], summary: 'playMedia' })
    .input(PlayMediaRequestSchema)
    .output(QueueSchema),
  postQueuesUpdateActivity: oc
    .route({
      method: 'POST',
      path: '/queues/updateActivity',
      tags: ['queues'],
      summary: 'updateActivity',
    })
    .input(UpdateActivityRequestSchema)
    .output(UpdateActivityResponseSchema),
}
