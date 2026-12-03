import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadDirectDebit2Schema } from '../components'

const t = initTRPC.create()

export const directDebitsRouter = t.router({
  getDirectDebits: t.procedure
    .output(Schema.toStandardSchemaV1(OBReadDirectDebit2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
