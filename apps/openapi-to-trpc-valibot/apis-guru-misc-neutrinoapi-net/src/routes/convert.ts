import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }))
    .output(ConvertResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
