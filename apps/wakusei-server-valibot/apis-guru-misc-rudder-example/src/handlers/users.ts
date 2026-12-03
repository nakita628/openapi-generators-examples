import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
      data: v.array(ValidatedUserSchema),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
