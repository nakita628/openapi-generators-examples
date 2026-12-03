import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NormJudgeSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normJudgeSearchRouter = t.router({
  getNormJudgeSearch: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormJudgeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeSearchNormJudgeSearchId: t.procedure
    .input(
      z.object({
        normJudgeSearchId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(1000)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(NormJudgeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
