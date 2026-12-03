import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IBANResultSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidate: t.procedure
    .input(z.object({ iban: z.string() }))
    .output(IBANResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
