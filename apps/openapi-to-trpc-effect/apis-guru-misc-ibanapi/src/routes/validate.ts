import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IBANResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String })))
    .output(Schema.toStandardSchemaV1(IBANResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
