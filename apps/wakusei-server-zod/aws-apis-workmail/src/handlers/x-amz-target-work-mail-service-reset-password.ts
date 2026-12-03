import { os } from '@orpc/server'
import { ResetPasswordRequestSchema, ResetPasswordResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceResetPassword = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ResetPassword',
    description: 'Allows the administrator to reset the password for a user.',
    successDescription: 'Success',
  })
  .input(ResetPasswordRequestSchema)
  .output(ResetPasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
