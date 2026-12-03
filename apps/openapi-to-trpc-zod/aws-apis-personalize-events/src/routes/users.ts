import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
