import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CorrectionSchema } from '../components'

const t = initTRPC.create()

export const correctionSearchRouter = t.router({
  getCorrectionSearch: t.procedure
    .input(v.partial(v.object({ query: v.string(), locale: v.nullable(v.string()) })))
    .output(CorrectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
