import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const surveyRouter = t.router({
  getSurveyResponsesConversationUuid: t.procedure
    .input(z.object({ conversation_uuid: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
