import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    description:
      'Adds one or more users to a Users dataset. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      datasetArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        ),
      users: type(type(UserSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of user data.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
