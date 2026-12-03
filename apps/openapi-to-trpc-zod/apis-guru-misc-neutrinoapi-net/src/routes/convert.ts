import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(z.object({ 'from-value': z.string(), 'from-type': z.string(), 'to-type': z.string() }))
    .output(ConvertResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
