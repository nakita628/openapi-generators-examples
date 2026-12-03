import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IBANResultBasicSchema } from '../components'

const t = initTRPC.create()

export const validateBasicRouter = t.router({
  getValidateBasic: t.procedure
    .input(z.object({ iban: z.string() }))
    .output(IBANResultBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
