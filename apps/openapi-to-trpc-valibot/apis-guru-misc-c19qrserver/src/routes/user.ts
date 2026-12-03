import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateUserResponseSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      v.partial(
        v.object({
          admin: v.pipe(
            v.boolean(),
            v.description(
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email address of the user record you want to create'),
            v.metadata({ examples: ['user@example.com'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the user record you want to create'),
            v.metadata({ examples: ['Jane Doe'] }),
          ),
          read_only: v.pipe(
            v.boolean(),
            v.description('Not used in this version of the API. For future use.'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(
      v.object({ userId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
    )
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(
      v.object({ userId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
