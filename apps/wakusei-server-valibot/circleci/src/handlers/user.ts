import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUserId = os
  .route({
    method: 'GET',
    path: '/user/{id}',
    tags: ['User'],
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    successDescription: 'User login information.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.object({
      avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the user.'),
      ),
      login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
      name: v.pipe(v.string(), v.description('The name of the user.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
