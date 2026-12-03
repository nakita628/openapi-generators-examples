import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      validatedUsers: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
        v.description('list of user to put in validated list'),
      ),
    }),
  )
  .output(
    v.object({
      action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
      data: ValidatedUserSchema,
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
  .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
  .output(
    v.object({
      action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
      data: v.pipe(
        v.string(),
        v.description('the user removed from validated list'),
        v.metadata({ examples: ['John Do'] }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
