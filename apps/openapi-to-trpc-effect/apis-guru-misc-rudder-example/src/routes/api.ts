import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChangeRequests: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listChangeRequests').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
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
