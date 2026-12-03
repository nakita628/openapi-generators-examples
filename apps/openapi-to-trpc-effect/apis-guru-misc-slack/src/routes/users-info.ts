import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersInfoRouter = t.router({
  getUsersInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          include_locale: Schema.optionalKey(Schema.Boolean),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ok: DefsOkTrueSchema, user: ObjsUserSchema }).annotate({
          description: 'Schema for successful response from users.info method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
