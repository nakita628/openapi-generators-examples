import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const magiclinkRouter = t.router({
  postMagiclink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          data: Schema.optionalKey(Schema.Struct({})),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
