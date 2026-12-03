import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPasswordForgottenKey = os
  .route({
    method: 'GET',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'confirmPasswordResetRequest',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasswordForgottenKey = os
  .route({
    method: 'POST',
    path: '/password_forgotten/{key}',
    tags: ['all', 'password_forgotten'],
    successDescription: 'resetPasswordForgotten',
  })
  .input(
    z.object({
      key: z.string(),
      pass: z.string().exactOptional(),
      pass2: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
