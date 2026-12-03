import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type(AddMediaIntentHandlingInvocationSchema).array())
    .output(type(AddMediaIntentHandlingInvocationResponseSchema).array()),
  postIntentPlayMedia: oc
    .route({ method: 'POST', path: '/intent/playMedia', tags: ['intent'], summary: 'playMedia' })
    .input(type(PlayMediaIntentHandlingInvocationSchema).array())
    .output(type(PlayMediaIntentHandlingInvocationResponseSchema).array()),
  postIntentUpdateMediaAffinity: oc
    .route({
      method: 'POST',
      path: '/intent/updateMediaAffinity',
      tags: ['intent'],
      summary: 'updateMediaAffinity',
    })
    .input(type(UpdateMediaAffinityIntentHandlingInvocationSchema).array())
    .output(type(UpdateMediaAffinityIntentHandlingInvocationResponseSchema).array()),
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
