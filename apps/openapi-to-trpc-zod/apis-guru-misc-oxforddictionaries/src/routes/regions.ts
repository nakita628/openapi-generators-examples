import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegionsSchema } from '../components'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegionsSourceLanguage: t.procedure
    .input(z.object({ source_language: z.literal('en') }))
    .output(RegionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
