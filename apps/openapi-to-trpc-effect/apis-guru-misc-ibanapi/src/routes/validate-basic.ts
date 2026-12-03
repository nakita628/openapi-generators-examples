import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IBANResultBasicSchema } from '../components'

const t = initTRPC.create()

export const validateBasicRouter = t.router({
  getValidateBasic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ iban: Schema.String })))
    .output(Schema.toStandardSchemaV1(IBANResultBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
