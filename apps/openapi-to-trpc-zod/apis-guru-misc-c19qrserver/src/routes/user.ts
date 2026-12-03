import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateUserResponseSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      z.object({
        admin: z
          .boolean()
          .meta({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(z.object({ userId: z.int().meta({ examples: [1] }) }))
    .output(UserRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(z.object({ userId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
