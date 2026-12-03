import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  JobSourceFileRequestSchema,
  QualityEvaluationDoneSchema,
  QualityEvaluationFailedSchema,
  VoiceTranslateCreateJobResponseSchema,
  VoiceTranslateJobParametersRequestSchema,
  VoiceTranslateJobStatusResponseSchema,
  VoiceTranslateJobTargetRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1JobsVoiceTranslate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.Literal('signed_url'))),
          source_file: JobSourceFileRequestSchema,
          parameters: Schema.optionalKey(VoiceTranslateJobParametersRequestSchema),
          targets: Schema.Array(VoiceTranslateJobTargetRequestSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'One or more translation targets. Each target produces a separate result.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceTranslateCreateJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsVoiceTranslateJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['a74d88fb-ed2a-4943-a664-a4512398b994'],
          }),
          include: Schema.optionalKey(Schema.Array(Schema.Literal('signed_url'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceTranslateJobStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QualityEvaluationsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.annotate({
            jsonSchemaExamples: ['04DE5AD98A02647D83285A36021911C6'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
