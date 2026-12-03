import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SurveyResponseSchema } from '../components'

const t = initTRPC.create()

export const surveyDefinitionsRouter = t.router({
  getSurveyDefinitionsSurveyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SurveyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SurveyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
