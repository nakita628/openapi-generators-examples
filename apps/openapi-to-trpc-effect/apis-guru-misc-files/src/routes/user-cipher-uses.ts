import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserCipherUseEntitySchema } from '../components'

const t = initTRPC.create()

export const userCipherUsesRouter = t.router({
  getUserCipherUses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserCipherUseEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
