import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.array(AddMediaIntentHandlingInvocationSchema))
  .output(z.array(AddMediaIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentPlayMedia = os
  .route({ method: 'POST', path: '/intent/playMedia', tags: ['intent'], summary: 'playMedia' })
  .input(z.array(PlayMediaIntentHandlingInvocationSchema))
  .output(z.array(PlayMediaIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntentUpdateMediaAffinity = os
  .route({
    method: 'POST',
    path: '/intent/updateMediaAffinity',
    tags: ['intent'],
    summary: 'updateMediaAffinity',
  })
  .input(z.array(UpdateMediaAffinityIntentHandlingInvocationSchema))
  .output(z.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
