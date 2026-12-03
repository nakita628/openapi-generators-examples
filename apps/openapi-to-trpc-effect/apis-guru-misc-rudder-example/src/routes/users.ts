import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listUsers').annotate({ description: 'The id of the action' }),
          data: Schema.Array(ValidatedUserSchema),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
