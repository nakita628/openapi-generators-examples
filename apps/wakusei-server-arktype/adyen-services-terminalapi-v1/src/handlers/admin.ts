import { os } from '@orpc/server'
import { AdminRequestSchema, AdminResponseSchema } from '../components'

export const postAdmin = os
  .route({
    method: 'POST',
    path: '/admin',
    summary: 'Admin Request',
    description: 'Empty.\nContent of the Custom Admin Request message.',
    successDescription:
      'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
  })
  .input(AdminRequestSchema)
  .output(AdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
