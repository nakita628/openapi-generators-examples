import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IBANResultBasicSchema } from '../components'

const t = initTRPC.create()

export const validateBasicRouter = t.router({
  getValidateBasic: t.procedure
    .input(v.object({ iban: v.string() }))
    .output(IBANResultBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
