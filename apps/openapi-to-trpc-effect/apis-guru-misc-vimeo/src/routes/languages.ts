import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LanguageSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.Literal('texttracks')) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LanguageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
