import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InterviewSchema, SurveyDetailSchema, SurveyMetadataSchema } from '../components'

const t = initTRPC.create()

export const SurveysRouter = t.router({
  getSurveys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SurveyDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSurveysSurveyIdInterviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          surveyId: Schema.String.check(Schema.isUUID()),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InterviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSurveysSurveyIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(SurveyMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
