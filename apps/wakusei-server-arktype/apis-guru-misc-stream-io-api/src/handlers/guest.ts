import { os } from '@orpc/server'
import { GuestRequestSchema, GuestResponseSchema } from '../components'

export const postGuest = os
  .route({
    method: 'POST',
    path: '/guest',
    tags: ['Users'],
    summary: 'Create guest',
    description: 'Creates guest user',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(GuestRequestSchema)
  .output(GuestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
