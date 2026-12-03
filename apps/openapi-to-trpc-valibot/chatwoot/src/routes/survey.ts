import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const surveyRouter = t.router({
  getSurveyResponsesConversationUuid: t.procedure
    .input(v.object({ conversation_uuid: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
