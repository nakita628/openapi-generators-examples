import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JudgeSchema } from '../components'

const t = initTRPC.create()

export const judgeRouter = t.router({
  getJudgeJudgeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          judgeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['JUDGgue04d2894de7a'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JudgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
