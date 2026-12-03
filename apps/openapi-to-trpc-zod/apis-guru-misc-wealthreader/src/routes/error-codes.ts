import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ErrorCodesSchema } from '../components'

const t = initTRPC.create()

export const errorCodesRouter = t.router({
  getErrorCodes: t.procedure
    .input(z.object({ lang: z.enum(['es', 'en']).default('es').exactOptional() }))
    .output(z.array(ErrorCodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
