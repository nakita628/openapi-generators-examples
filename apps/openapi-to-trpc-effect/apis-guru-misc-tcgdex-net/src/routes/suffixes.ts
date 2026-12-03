import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const suffixesRouter = t.router({
  getSuffixes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuffixesSuffix: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ suffix: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
