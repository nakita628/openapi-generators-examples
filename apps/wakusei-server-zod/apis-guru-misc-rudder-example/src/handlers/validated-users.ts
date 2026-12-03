import { os } from '@orpc/server'
import * as z from 'zod'
import { ValidatedUserSchema } from '../components'

export const postValidatedUsers = os
  .route({
    method: 'POST',
    path: '/validatedUsers',
    tags: ['🧩 Change requests'],
    summary: 'Update validated user list',
    description: 'Add and remove user from validated users',
    successDescription: 'Updated',
  })
  .input(
    z.object({
      validatedUsers: z
        .array(z.string().meta({ examples: ['John Do'] }))
        .meta({ description: 'list of user to put in validated list' }),
    }),
  )
  .output(
    z.object({
      action: z.literal('addUser').meta({ description: 'The id of the action' }),
      data: ValidatedUserSchema,
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteValidatedUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/validatedUsers/{username}',
    tags: ['🧩 Change requests'],
    summary: 'Remove an user from validated user list',
    description: 'The user is again subject to workflow validation',
    successDescription: 'Removed user',
  })
  .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
  .output(
    z.object({
      action: z.literal('listUsers').meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({ description: 'the user removed from validated list', examples: ['John Do'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
