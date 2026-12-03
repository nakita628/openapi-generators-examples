import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.array(AddMediaIntentHandlingInvocationSchema))
  .output(v.array(AddMediaIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentPlayMedia = os
  .route({ method: 'POST', path: '/intent/playMedia', tags: ['intent'], summary: 'playMedia' })
  .input(v.array(PlayMediaIntentHandlingInvocationSchema))
  .output(v.array(PlayMediaIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentUpdateMediaAffinity = os
  .route({
    method: 'POST',
    path: '/intent/updateMediaAffinity',
    tags: ['intent'],
    summary: 'updateMediaAffinity',
  })
  .input(v.array(UpdateMediaAffinityIntentHandlingInvocationSchema))
  .output(v.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
