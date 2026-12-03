import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const questionRouter = t.router({
  getQuestionPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
