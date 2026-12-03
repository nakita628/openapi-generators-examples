import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPasswordForgotten = os
  .route({
    method: 'GET',
    path: '/password_forgotten',
    tags: ['all', 'password_forgotten'],
    successDescription: 'getPasswordForgottenForm',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasswordForgotten = os
  .route({
    method: 'POST',
    path: '/password_forgotten',
    tags: ['all', 'password_forgotten'],
    successDescription: 'askForPasswordResetViaForm',
  })
  .input(v.object({ login: v.optional(v.string()), drop_tokens: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPasswordForgottenKey = os
  .route({
    method: 'GET',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'confirmPasswordResetRequest',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasswordForgottenKey = os
  .route({
    method: 'POST',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'resetPasswordForgotten',
  })
  .input(v.object({ key: v.string(), pass: v.optional(v.string()), pass2: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
