import { os } from '@orpc/server'
import * as z from 'zod'
import { ValidatedUserSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['🧩 Change requests'],
    summary: 'List user',
    description: 'List all validated and unvalidated users',
    successDescription: 'List users',
  })
  .output(
    z.object({
      action: z.literal('listUsers').meta({ description: 'The id of the action' }),
      data: z.array(ValidatedUserSchema),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
