import { os } from '@orpc/server'
import { DiagnosisRequestSchema, DiagnosisResponseSchema } from '../components'

export const postDiagnosis = os
  .route({
    method: 'POST',
    path: '/diagnosis',
    summary: 'Diagnosis Request',
    description:
      'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
    successDescription:
      'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
  })
  .input(DiagnosisRequestSchema)
  .output(DiagnosisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
