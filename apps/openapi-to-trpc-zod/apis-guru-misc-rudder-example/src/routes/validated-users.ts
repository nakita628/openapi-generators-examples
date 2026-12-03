import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const validatedUsersRouter = t.router({
  postValidatedUsers: t.procedure
    .input(
      z.object({
        validatedUsers: z
          .array(z.string().meta({ examples: ['John Do'] }))
          .meta({ description: 'list of user to put in validated list' }),
      }),
    )
    .output(
      z.object({
        action: z.literal('addUser').meta({ description: 'The id of the action' }),
        data: ValidatedUserSchema,
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteValidatedUsersUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) }))
    .output(
      z.object({
        action: z.literal('listUsers').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({ description: 'the user removed from validated list', examples: ['John Do'] }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
