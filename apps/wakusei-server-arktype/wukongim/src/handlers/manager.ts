import { os } from '@orpc/server'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../components'

export const postManagerLogin = os
  .route({
    method: 'POST',
    path: '/manager/login',
    tags: ['Manager'],
    summary: 'Manager Login',
    description: 'Login for manager access',
    successDescription: 'Login successful',
  })
  .input(ManagerLoginRequestSchema)
  .output(ManagerLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
