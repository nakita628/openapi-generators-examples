import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegionsSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegionsSourceLanguage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_language: Schema.Literal('en') })))
    .output(Schema.toStandardSchemaV1(RegionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
