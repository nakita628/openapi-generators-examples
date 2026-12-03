import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ErrorCodesSchema } from '../components'

const t = initTRPC.create()

export const errorCodesRouter = t.router({
  getErrorCodes: t.procedure
    .input(v.object({ lang: v.optional(v.picklist(['es', 'en']), 'es') }))
    .output(v.array(ErrorCodesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
