import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NormAttorneySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normAttorneySearchRouter = t.router({
  getNormAttorneySearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000)),
          pageNumber: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormAttorneySearchNormAttorneySearchId: t.procedure
    .input(
      v.object({
        normAttorneySearchId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(NormAttorneySearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
