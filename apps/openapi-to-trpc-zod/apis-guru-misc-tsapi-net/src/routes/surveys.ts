import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

const t = initTRPC.create()

export const SurveysRouter = t.router({
  getSurveys: t.procedure.output(z.array(SurveyDetailSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSurveysSurveyIdInterviews: t.procedure
    .input(
      z.object({
        surveyId: z.uuid(),
        start: z.int32().exactOptional(),
        maxLength: z.int32().exactOptional(),
      }),
    )
    .output(z.array(InterviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSurveysSurveyIdMetadata: t.procedure
    .input(z.object({ surveyId: z.uuid() }))
    .output(SurveyMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
