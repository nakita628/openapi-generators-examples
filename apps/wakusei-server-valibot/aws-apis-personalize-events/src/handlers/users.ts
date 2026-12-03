import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      datasetArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
        v.description(
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        ),
      ),
      users: v.pipe(
        v.pipe(v.array(UserSchema), v.minLength(1), v.maxLength(10)),
        v.description('A list of user data.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
