import { initTRPC, TRPCError } from '@trpc/server'
import { SMSReponseSchema, SMSRequestSchema } from '../components'

const t = initTRPC.create()

export const smsmultiRouter = t.router({
  postSmsmulti: t.procedure
    .input(SMSRequestSchema)
    .output(SMSReponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
