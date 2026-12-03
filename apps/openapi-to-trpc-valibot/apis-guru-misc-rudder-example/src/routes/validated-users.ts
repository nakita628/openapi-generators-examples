import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const validatedUsersRouter = t.router({
  postValidatedUsers: t.procedure
    .input(
      v.object({
        validatedUsers: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
          v.description('list of user to put in validated list'),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
        data: ValidatedUserSchema,
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteValidatedUsersUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }))
    .output(
      v.object({
        action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('the user removed from validated list'),
          v.metadata({ examples: ['John Do'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
