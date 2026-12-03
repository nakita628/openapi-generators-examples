import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SurveyResponseSchema } from '../components'

const t = initTRPC.create()

export const surveyDefinitionsRouter = t.router({
  getSurveyDefinitionsSurveyId: t.procedure
    .input(z.object({ SurveyId: z.string() }))
    .output(SurveyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
