import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const caseSearchRouter = t.router({
  getCaseSearch: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000)),
        sort: v.pipe(
          v.optional(v.picklist(['filedDate', 'relevancy']), 'filedDate'),
          v.metadata({ examples: ['filedDate'] }),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseSearchCaseSearchId: t.procedure
    .input(
      v.object({
        caseSearchId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
