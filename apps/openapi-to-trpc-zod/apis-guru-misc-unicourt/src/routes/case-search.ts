import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const caseSearchRouter = t.router({
  getCaseSearch: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000),
        sort: z
          .enum(['filedDate', 'relevancy'])
          .default('filedDate')
          .meta({ examples: ['filedDate'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseSearchCaseSearchId: t.procedure
    .input(
      z.object({
        caseSearchId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
