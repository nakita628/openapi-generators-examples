import { os } from '@orpc/server'
import { type } from 'arktype'
import { NewPasswordSchema } from '../components'

export const postResetPassword = os
  .route({
    method: 'POST',
    path: '/reset-password',
    tags: ['PasswordResetTokens'],
    summary: 'Create a password reset token',
    description: 'Creates a password reset token',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(type({ email: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResetPassword = os
  .route({
    method: 'DELETE',
    path: '/reset-password',
    tags: ['PasswordResetTokens'],
    summary: 'Reset current user password',
    description: 'Resets current user password.',
    successStatus: 201,
    successDescription: 'ok',
  })
  .output(NewPasswordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
