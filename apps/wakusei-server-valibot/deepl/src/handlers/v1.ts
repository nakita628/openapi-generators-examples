import { os } from '@orpc/server'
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

export const postV1JobsVoiceTranslate = os
  .route({
    method: 'POST',
    path: '/v1/jobs/voice/translate',
    tags: ['VoiceTranslateJob'],
    summary: 'Create a voice translation job',
    description:
      'Creates an async voice translation job. The response includes an upload URL for the source audio file.',
    successStatus: 201,
    successDescription: 'Job created successfully.',
  })
  .input(
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('signed_url')),
        ),
      ),
      source_file: JobSourceFileRequestSchema,
      parameters: v.optional(VoiceTranslateJobParametersRequestSchema),
      targets: v.pipe(
        v.pipe(v.array(VoiceTranslateJobTargetRequestSchema), v.minLength(1)),
        v.description('One or more translation targets. Each target produces a separate result.'),
      ),
    }),
  )
  .output(VoiceTranslateCreateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1JobsVoiceTranslateJobId = os
  .route({
    method: 'GET',
    path: '/v1/jobs/voice/translate/{job_id}',
    tags: ['VoiceTranslateJob'],
    summary: 'Get voice translation job status',
    description:
      "Returns the current status of a voice translation job, including per-target result statuses.\n\nWhen a target's status is `complete`, the response includes a `download_url` and `signature` for that target. Results are returned in the same order as the targets in the create request.",
    successDescription: 'Job status retrieved successfully.',
  })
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
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('signed_url')),
        ),
      ),
    }),
  )
  .output(VoiceTranslateJobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1QualityEvaluationsJobId = os
  .route({
    method: 'GET',
    path: '/v1/quality-evaluations/{job_id}',
    tags: ['QualityEvaluation'],
    summary: 'Poll for the evaluation result',
    description:
      'Returns the current state of a quality evaluation. While the evaluation is in progress the response carries only status information; once it completes, the response carries the full report.\n\nEvaluations are requested with `enable_quality_evaluation` on [`POST /v2/document`](/api-reference/document/upload-and-translate-a-document). There is no public endpoint for starting one.',
    successDescription:
      'Polling result. The response shape depends on the `status` field. `done` carries the full report; `error` carries error details.',
  })
  .input(
    v.object({
      job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
    }),
  )
  .output(v.union([QualityEvaluationDoneSchema, QualityEvaluationFailedSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
