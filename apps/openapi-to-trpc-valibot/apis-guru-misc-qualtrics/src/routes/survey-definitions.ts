import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SurveyResponseSchema } from '../components'

const t = initTRPC.create()

export const surveyDefinitionsRouter = t.router({
  getSurveyDefinitionsSurveyId: t.procedure
    .input(v.object({ SurveyId: v.string() }))
    .output(SurveyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
