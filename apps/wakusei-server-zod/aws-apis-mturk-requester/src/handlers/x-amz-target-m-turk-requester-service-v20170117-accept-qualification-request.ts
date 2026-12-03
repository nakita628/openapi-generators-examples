import { os } from '@orpc/server'
import {
  AcceptQualificationRequestRequestSchema,
  AcceptQualificationRequestResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117AcceptQualificationRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.AcceptQualificationRequest',
    description:
      "<p> The <code>AcceptQualificationRequest</code> operation approves a Worker's request for a Qualification. </p> <p> Only the owner of the Qualification type can grant a Qualification request for that type. </p> <p> A successful request for the <code>AcceptQualificationRequest</code> operation returns with no errors and an empty body. </p>",
    successDescription: 'Success',
  })
  .input(AcceptQualificationRequestRequestSchema)
  .output(AcceptQualificationRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
