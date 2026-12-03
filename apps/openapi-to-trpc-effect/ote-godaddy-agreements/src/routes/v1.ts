import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LegalAgreementSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Agreements: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ keys: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
