import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
