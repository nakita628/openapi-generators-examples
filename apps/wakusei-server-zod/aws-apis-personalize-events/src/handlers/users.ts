import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      datasetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        }),
      users: z.array(UserSchema).min(1).max(10).meta({ description: 'A list of user data.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
