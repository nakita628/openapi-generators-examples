import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JudgeSchema } from '../components'

const t = initTRPC.create()

export const judgeRouter = t.router({
  getJudgeJudgeId: t.procedure
    .input(
      z.object({
        judgeId: z
          .string()
          .length(18)
          .meta({ examples: ['JUDGgue04d2894de7a'] }),
      }),
    )
    .output(JudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
