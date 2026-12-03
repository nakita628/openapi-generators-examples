import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ 'login?': type('string'), 'drop_tokens?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPasswordForgottenKey = os
  .route({
    method: 'GET',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'confirmPasswordResetRequest',
  })
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasswordForgottenKey = os
  .route({
    method: 'POST',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'resetPasswordForgotten',
  })
  .input(type({ key: type('string'), 'pass?': type('string'), 'pass2?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
