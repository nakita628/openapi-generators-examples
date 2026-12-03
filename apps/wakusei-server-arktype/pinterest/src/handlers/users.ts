import { os } from '@orpc/server'
import { type } from 'arktype'
import { InterestSchema } from '../components'

export const getUsersUsernameInterestsFollow = os
  .route({
    method: 'GET',
    path: '/users/{username}/interests/follow',
    tags: ['user_account'],
    summary: 'List following interests',
    description: "Get a list of a user's following interests in one place.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      username: type('string').and(/(?!^\d+$)^.+$/),
      'bookmark?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'bookmark?': 'string | null', items: type(InterestSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
