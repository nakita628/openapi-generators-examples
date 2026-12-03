import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TopSearchesSchema } from '../components'

const t = initTRPC.create()

export const topSearchesRouter = t.router({
  getTopSearches: t.procedure
    .input(z.object({ locale: z.string().nullable().exactOptional() }))
    .output(TopSearchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
