import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const avatarRouter = t.router({
  getAvatarContactContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.String,
          rc_uid: Schema.optionalKey(Schema.String),
          rc_token: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
