import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSocket: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idSession: Schema.String,
          key: Schema.String,
          token: Schema.String,
          idBoard: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSessionStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idSession: Schema.String,
          key: Schema.String,
          token: Schema.String,
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
