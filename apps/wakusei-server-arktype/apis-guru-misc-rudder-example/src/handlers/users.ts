import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      action: type("'listUsers'").describe('The id of the action'),
      data: type(ValidatedUserSchema).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
