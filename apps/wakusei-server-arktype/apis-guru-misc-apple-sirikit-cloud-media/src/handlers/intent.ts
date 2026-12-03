import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddMediaIntentHandlingInvocationResponseSchema,
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from '../components'

export const postIntentAddMedia = os
  .route({ method: 'POST', path: '/intent/addMedia', tags: ['intent'], summary: 'addMedia' })
  .input(type(AddMediaIntentHandlingInvocationSchema).array())
  .output(type(AddMediaIntentHandlingInvocationResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentPlayMedia = os
  .route({ method: 'POST', path: '/intent/playMedia', tags: ['intent'], summary: 'playMedia' })
  .input(type(PlayMediaIntentHandlingInvocationSchema).array())
  .output(type(PlayMediaIntentHandlingInvocationResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentUpdateMediaAffinity = os
  .route({
    method: 'POST',
    path: '/intent/updateMediaAffinity',
    tags: ['intent'],
    summary: 'updateMediaAffinity',
  })
  .input(type(UpdateMediaAffinityIntentHandlingInvocationSchema).array())
  .output(type(UpdateMediaAffinityIntentHandlingInvocationResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
