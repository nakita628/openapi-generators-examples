import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const surveyRouter = t.router({
  getSurveyResponsesConversationUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_uuid: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
