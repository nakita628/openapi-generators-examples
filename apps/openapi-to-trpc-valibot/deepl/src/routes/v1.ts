import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        include: v.optional(v.array(v.literal('signed_url'))),
        source_file: JobSourceFileRequestSchema,
        parameters: v.optional(VoiceTranslateJobParametersRequestSchema),
        targets: v.pipe(
          v.pipe(v.array(VoiceTranslateJobTargetRequestSchema), v.minLength(1)),
          v.description('One or more translation targets. Each target produces a separate result.'),
        ),
      }),
    )
    .output(VoiceTranslateCreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsVoiceTranslateJobId: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
        ),
        include: v.optional(v.array(v.literal('signed_url'))),
      }),
    )
    .output(VoiceTranslateJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QualityEvaluationsJobId: t.procedure
    .input(
      v.object({
        job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
      }),
    )
    .output(v.union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
