import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RelatedSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const relatedSearchesRouter = t.router({
  getRelatedSearches: t.procedure
    .input(z.object({ q: z.string().meta({ examples: ['evergrande'] }) }))
    .output(RelatedSearchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
