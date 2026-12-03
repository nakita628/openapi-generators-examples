import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JudgeSchema } from '../components'

const t = initTRPC.create()

export const judgeRouter = t.router({
  getJudgeJudgeId: t.procedure
    .input(
      v.object({
        judgeId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['JUDGgue04d2894de7a'] }),
        ),
      }),
    )
    .output(JudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
