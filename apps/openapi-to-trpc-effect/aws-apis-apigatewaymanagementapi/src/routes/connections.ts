import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConnectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.String,
          Data: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 131072, {
              expected: 'a string of at most 131072 characters',
            }),
          ).annotate({
            description: 'The data to be sent to the client specified by its connection id.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
