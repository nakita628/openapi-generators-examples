import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadDirectDebit2Schema } from '../components'

const t = initTRPC.create()

export const directDebitsRouter = t.router({
  getDirectDebits: t.procedure.output(OBReadDirectDebit2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
