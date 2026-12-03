import { os } from '@orpc/server'
import { LogoutRequestSchema, LogoutResponseSchema } from '../components'

export const postLogout = os
  .route({
    method: 'POST',
    path: '/logout',
    summary: 'Logout Request',
    description: 'Empty.\nContent of the Logout Request message.',
    successDescription:
      'It conveys the result of the Logout.\nContent of the Logout Response message.',
  })
  .input(LogoutRequestSchema)
  .output(LogoutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
