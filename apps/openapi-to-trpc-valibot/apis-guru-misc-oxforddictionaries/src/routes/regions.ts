import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegionsSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegionsSourceLanguage: t.procedure
    .input(v.object({ source_language: v.literal('en') }))
    .output(RegionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
