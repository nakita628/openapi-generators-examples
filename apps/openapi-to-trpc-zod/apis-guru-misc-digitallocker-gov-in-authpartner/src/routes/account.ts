import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VerifyAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount1Pushuri: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount2Verify: t.procedure.output(VerifyAccountResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
