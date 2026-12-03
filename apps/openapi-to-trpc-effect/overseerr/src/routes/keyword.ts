import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { KeywordSchema } from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeywordKeywordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keywordId: Schema.Number.annotate({ jsonSchemaExamples: [1] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
