import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      successDescription: 'A representation of a user',
    })
    .input(type({ username: type('string') }))
    .output(type({ 'id?': 'number.integer', 'firstname?': 'string', 'lastname?': 'string' })),
  getUsersUseridPhoto: oc
    .route({ method: 'GET', path: '/users/{userid}/photo', successDescription: 'A photo image' })
    .input(
      type({
        userid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
}
