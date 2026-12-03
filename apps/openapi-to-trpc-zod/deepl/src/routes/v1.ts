import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include: z.array(z.literal('signed_url')).exactOptional(),
        source_file: JobSourceFileRequestSchema,
        parameters: VoiceTranslateJobParametersRequestSchema.exactOptional(),
        targets: z
          .array(VoiceTranslateJobTargetRequestSchema)
          .min(1)
          .meta({
            description: 'One or more translation targets. Each target produces a separate result.',
          }),
      }),
    )
    .output(VoiceTranslateCreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JobsVoiceTranslateJobId: t.procedure
    .input(
      z.object({
        job_id: z.uuid().meta({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
        include: z.array(z.literal('signed_url')).exactOptional(),
      }),
    )
    .output(VoiceTranslateJobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QualityEvaluationsJobId: t.procedure
    .input(
      z.object({ job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }) }),
    )
    .output(z.xor([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
