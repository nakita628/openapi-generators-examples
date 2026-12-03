import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RelatedSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const relatedSearchesRouter = t.router({
  getRelatedSearches: t.procedure
    .input(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrande'] })) }))
    .output(RelatedSearchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
