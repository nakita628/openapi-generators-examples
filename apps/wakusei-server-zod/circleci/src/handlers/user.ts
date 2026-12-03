import { os } from '@orpc/server'
import * as z from 'zod'

export const getUserId = os
  .route({
    method: 'GET',
    path: '/user/{id}',
    tags: ['User'],
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    successDescription: 'User login information.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
      id: z.uuid().meta({ description: 'The unique ID of the user.' }),
      login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
      name: z.string().meta({ description: 'The name of the user.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
