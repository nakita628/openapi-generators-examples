import { os } from '@orpc/server'
import { OperationStatusSchema, PasswordUpdateContentSchema } from '../components'

export const postPassword = os
  .route({
    method: 'POST',
    path: '/password',
    tags: ['User'],
    summary: 'Update your account password',
    description:
      'Password should contain at least one uppercase, lowercase character and one number',
    successDescription: 'Successful operation',
  })
  .input(PasswordUpdateContentSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
