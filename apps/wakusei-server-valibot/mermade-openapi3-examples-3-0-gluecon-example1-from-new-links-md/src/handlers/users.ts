import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    successDescription: 'A representation of a user',
  })
  .input(v.object({ username: v.string() }))
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        firstname: v.string(),
        lastname: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUseridPhoto = os
  .route({ method: 'GET', path: '/users/{userid}/photo', successDescription: 'A photo image' })
  .input(
    v.object({
      userid: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
