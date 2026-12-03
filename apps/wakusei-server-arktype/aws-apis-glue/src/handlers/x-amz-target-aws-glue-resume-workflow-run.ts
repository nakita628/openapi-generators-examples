import { os } from '@orpc/server'
import { ResumeWorkflowRunRequestSchema, ResumeWorkflowRunResponseSchema } from '../components'

export const postXAmzTargetAWSGlueResumeWorkflowRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ResumeWorkflowRun',
    description:
      'Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run.',
    successDescription: 'Success',
  })
  .input(ResumeWorkflowRunRequestSchema)
  .output(ResumeWorkflowRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
