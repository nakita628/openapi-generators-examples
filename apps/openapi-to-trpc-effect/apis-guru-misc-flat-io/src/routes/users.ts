import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserLikes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, ids: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ user: Schema.String, parent: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
