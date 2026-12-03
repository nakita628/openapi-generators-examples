import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { KycResponseSchema } from '../components'

const t = initTRPC.create()

export const kycRouter = t.router({
  getKyc: t.procedure.output(Schema.toStandardSchemaV1(KycResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
