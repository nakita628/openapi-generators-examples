import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'signed_url'[]"),
      source_file: JobSourceFileRequestSchema,
      'parameters?': VoiceTranslateJobParametersRequestSchema,
      targets: type(type(VoiceTranslateJobTargetRequestSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('One or more translation targets. Each target produces a separate result.'),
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
    type({
      job_id: type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'signed_url'[]"),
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
  .input(type({ job_id: type('string') }))
  .output(type(QualityEvaluationDoneSchema).or(QualityEvaluationFailedSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
