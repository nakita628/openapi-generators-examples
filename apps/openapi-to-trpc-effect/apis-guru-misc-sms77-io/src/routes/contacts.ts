import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('read'),
          json: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['"1";"Tommy Tester";"0049179876543210"'] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['del', 'write']),
          json: Schema.Literals([0, 1]).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          id: Schema.optionalKey(Schema.String),
          nick: Schema.optionalKey(Schema.String),
          empfaenger: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [152] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
