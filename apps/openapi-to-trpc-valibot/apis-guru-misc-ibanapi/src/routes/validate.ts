import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IBANResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(v.object({ iban: v.string() }))
    .output(IBANResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
