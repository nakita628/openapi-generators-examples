import { os } from '@orpc/server'
import * as z from 'zod'

export const getUsersIdentity = os
  .route({
    method: 'GET',
    path: '/users.identity',
    tags: ['users'],
    description: "Get a user's identity.",
    successDescription: 'You will receive at a minimum the following information:',
  })
  .input(z.object({ token: z.string().exactOptional() }))
  .output(
    z.any().meta({ description: 'Schema for successful response from users.identity method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
