import { os } from '@orpc/server'
import { GetAssessmentReportRequestSchema, GetAssessmentReportResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceGetAssessmentReport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.GetAssessmentReport',
    description:
      'Produces an assessment report that includes detailed and comprehensive results of a specified assessment run. ',
    successDescription: 'Success',
  })
  .input(GetAssessmentReportRequestSchema)
  .output(GetAssessmentReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
