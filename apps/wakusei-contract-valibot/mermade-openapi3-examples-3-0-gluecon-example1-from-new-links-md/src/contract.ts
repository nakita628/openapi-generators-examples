import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getUsersUsername: oc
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
    ),
  getUsersUseridPhoto: oc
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
    ),
}
